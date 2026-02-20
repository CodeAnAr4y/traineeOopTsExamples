type NotificationListener = (message: string) => void;

class BankAccount {
  private _balance: number;
  private listeners: NotificationListener[] = [];
  constructor(readonly owner: string, startingBalance: number = 0) {
    this._balance = startingBalance;
  }

  onNotify(listener: NotificationListener): void {
    this.listeners.push(listener);
  }

  deposit(amount: number): void {
    if (amount <= 0) throw new Error("amout should be greater then 0");
    this._balance += amount;
    this.emit(
      `You successfully deposited ${amount}. Your balance now: ${this.balance}`
    );
  }

  withdraw(amount: number): void {
    if (amount <= 0) throw new Error("amout should be greater then 0");
    if (this.balance < amount) throw new Error("not enough money");
    this._balance -= amount;
    this.emit(
      `You successfully withdrawn ${amount}. Your balance now: ${this.balance}`
    );
  }

  private emit(message: string): void {
    this.listeners.forEach((listener) => listener(message));
  }

  get balance(): number {
    return this._balance;
  }
}

abstract class NotificationService {
  abstract send(msg: string): string;

  protected _format(msg: string): `[NoticeService] ${string}` {
    return `[NoticeService] ${msg}`;
  }
}

class EmailNotificationService extends NotificationService {
  constructor(readonly emailAddress: string) {
    super();
  }
  override send(message: string): string {
    const formatted = this._format(message);
    return `Email to ${this.emailAddress} : ${formatted}`;
  }
}

class SmsNotificationService extends NotificationService {
  constructor(readonly phoneNumber: string) {
    super();
  }
  override send(msg: string): string {
    const formatted = this._format(msg);
    return `SMS to ${this.phoneNumber} : ${formatted}`;
  }
}

const acc = new BankAccount("Arthur Sultanov", 100);
const emailService = new EmailNotificationService("archi.sb.pochta@gmail.com");
const smsService = new SmsNotificationService("+(375) 25 999-34-54");

acc.onNotify((message: string) => {
  console.log(emailService.send(message));
});

acc.onNotify((message: string) => {
  console.log(smsService.send(message));
});

acc.deposit(1000);
console.log("__________");
acc.withdraw(500);
