// ---------- Domain ----------
type Currency = "USD" | "EUR";
type Money = { amount: number; currency: Currency };

type OrderItem = { title: string; price: Money; qty: number };

class Order {
  // Инкапсуляция: состояние внутри, доступ через методы
  private readonly items: OrderItem[] = [];

  constructor(public readonly id: string, public readonly currency: Currency) {}

  addItem(item: Omit<OrderItem, "price"> & { price: Money }) {
    if (item.price.currency !== this.currency) {
      throw new Error("Order currency mismatch");
    }
    if (item.qty <= 0) throw new Error("qty must be > 0");
    this.items.push(item);
  }

  getItems(): ReadonlyArray<OrderItem> {
    return this.items;
  }
}

// ---------- SRP: расчёты отдельно ----------
interface ITotalCalculator {
  total(order: Order): Money;
}

class SimpleTotalCalculator implements ITotalCalculator {
  total(order: Order): Money {
    const amount = order
      .getItems()
      .reduce((sum, i) => sum + i.price.amount * i.qty, 0);

    return { amount, currency: order.currency };
  }
}

// ---------- Payments (DIP + OCP) ----------
type Receipt = { id: string; paid: Money; provider: string };

interface IPaymentProcessor {
  pay(total: Money): Receipt;
}

// ISP: возврат — отдельный контракт (не всем нужен)
interface IRefundable {
  refund(receipt: Receipt): void;
}

// Абстракция + наследование: общий код/проверки в базовом классе
abstract class PaymentProcessorBase implements IPaymentProcessor {
  constructor(protected readonly provider: string) {}

  pay(total: Money): Receipt {
    this.validate(total);
    return this.doPay(total);
  }

  protected validate(total: Money) {
    if (total.amount <= 0) throw new Error("Nothing to pay");
  }

  protected abstract doPay(total: Money): Receipt;
}

class CardProcessor extends PaymentProcessorBase implements IRefundable {
  constructor() {
    super("CARD");
  }

  protected doPay(total: Money): Receipt {
    return { id: `rcpt_${Date.now()}`, paid: total, provider: this.provider };
  }

  refund(receipt: Receipt): void {
    console.log(`[${this.provider}] refund ->`, receipt.id);
  }
}

class CashProcessor extends PaymentProcessorBase {
  constructor() {
    super("CASH");
  }

  protected doPay(total: Money): Receipt {
    return { id: `rcpt_${Date.now()}`, paid: total, provider: this.provider };
  }
}

// ---------- High-level services ----------
interface ILogger {
  info(message: string): void;
}

class ConsoleLogger implements ILogger {
  info(message: string) {
    console.log(message);
  }
}

// DIP: сервис зависит от интерфейсов, а не от конкретных классов оплат/логгеров
class CheckoutService {
  constructor(
    private readonly totals: ITotalCalculator,
    private readonly payments: IPaymentProcessor,
    private readonly logger: ILogger
  ) {}

  checkout(order: Order): Receipt {
    const total = this.totals.total(order);
    this.logger.info(`Order ${order.id}: total ${total.amount} ${total.currency}`);
    const receipt = this.payments.pay(total);
    this.logger.info(`Paid via ${receipt.provider}, receipt=${receipt.id}`);
    return receipt;
  }
}

// Узкий сервис для возвратов: требует только IRefundable (ISP)
class RefundService {
  constructor(private readonly refundable: IRefundable, private readonly logger: ILogger) {}

  refund(receipt: Receipt) {
    this.refundable.refund(receipt);
    this.logger.info(`Refunded receipt=${receipt.id}`);
  }
}

// ---------- Usage (полиморфизм) ----------
const order = new Order("ORD-1", "USD");
order.addItem({ title: "Book", price: { amount: 10, currency: "USD" }, qty: 2 });
order.addItem({ title: "Pen", price: { amount: 1.5, currency: "USD" }, qty: 3 });

const logger = new ConsoleLogger();
const totals = new SimpleTotalCalculator();

// Можно подставить любой процессор, который реализует IPaymentProcessor (полиморфизм)
const checkoutByCard = new CheckoutService(totals, new CardProcessor(), logger);
const receipt = checkoutByCard.checkout(order);

const refundService = new RefundService(new CardProcessor(), logger);
refundService.refund(receipt);

// Если захотим оплату наличными — просто меняем реализацию, код CheckoutService не трогаем
const checkoutByCash = new CheckoutService(totals, new CashProcessor(), logger);
checkoutByCash.checkout(order);