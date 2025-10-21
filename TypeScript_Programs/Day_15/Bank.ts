class BankAccount {
  public ownerName: string;
  private balance: number;
  protected accountType: string;

  constructor(ownerName: string, balance: number, accountType: string) {
    this.ownerName = ownerName;
    this.balance = balance;
    this.accountType = accountType;
  }

  deposite(amount: number) {
    this.balance = amount + this.balance;
    console.log(`${this.balance}`);
  }

  // private function cant be access outside of the class
   showBalance() {    
    console.log(`${this.balance}`);
  }

  
}


class SavingAccount extends BankAccount{

showaccountType(){
    console.log(`${this.accountType}`);    
}

}

const SA = new SavingAccount("DK", 600, "Deposit");


SA.showBalance();
SA.deposite(600);
SA.showaccountType();
