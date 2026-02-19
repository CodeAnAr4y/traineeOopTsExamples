class BankAccount {
  private _balance = 0;
  constructor(
    readonly owner: string,
    startingBalance: number = 0,
    private smsNotificationService: SmsNotificationService,
    private emailNotificationService: EmailNotificationService
  ) {
    this._balance = startingBalance;
  }

  deposit(amount: number): void {
    if (amount <= 0) throw new Error("amout should be greater then 0");
    this._balance += amount;
    this.notifyViaServices(
      `You successfully deposited ${amount}. Your balance now: ${this.balance}`
    );
  }

  withdraw(amount: number): void {
    if (amount <= 0) throw new Error("amout should be greater then 0");
    if (this.balance < amount) throw new Error("not enough money");
    this._balance -= amount;
    this.notifyViaServices(
      `You successfully withdrawn ${amount}. Your balance now: ${this.balance}`
    );
  }

  get balance(): number {
    return this._balance;
  }

  notifyViaServices(message: string): void {
    console.log(this.emailNotificationService.send(message));
    console.log(this.smsNotificationService.send(message));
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

const emailService: EmailNotificationService = new EmailNotificationService(
  "archi.sb.pochta@gmail.com"
);
const smsService: SmsNotificationService = new SmsNotificationService(
  "+(375) 25 999-34-54"
);
const acc = new BankAccount("Arthur Sultanov", 100, smsService, emailService);

acc.deposit(1000);
console.log();
acc.withdraw(500);
