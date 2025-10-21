import { Locator, Page } from "playwright/test";

// test we shouldn't include, since we are only keeping the locators here.

// Page object is a class..

// classname should be equal to the file name.

// Export is mandatory for all classes

export class loginPage {
  // These three thing, we should include in class. It follow encapsulation. Means wrapping up the data
  // define the variables..-> All the variables should be private and read only
  // constructor
  //action methods

  // define the variables..-> All the variables should be private and read only

  private readonly page: Page; //=> if we set it as readonly, the value cant be changed.
  private readonly loginLink: Locator;
  private readonly usernameInput: Locator;
  private readonly passwordInput: Locator;
  private readonly loginBtn: Locator;

  // constructor

  constructor(page: Page) {
    this.page = page; // we assigning into local

    // this refers the local variable.

    this.loginLink = this.page.locator("#login2");
    this.usernameInput = this.page.locator("#loginusername");
    this.passwordInput = this.page.locator("#loginpassword");
    this.loginBtn = this.page.locator("//button[@onclick = 'logIn()']");
  }

  // Actions

  // all the actions methods should be Async
  // Naming of the functions should be more meaningful
  async clkLoginLink() {
    await this.loginLink.click();
  }


  /**
   *  Return Type example, since the below one, Not returning anything
   * async clkLoginLink():Promise<void> {
   * await this.loginLink.click();
   * }   
   */

  async enterUserName(username: string) {
    await this.usernameInput.clear();
    await this.usernameInput.fill(username);
  }

  async enterPassword(password: string) {
    await this.passwordInput.clear();
    await this.passwordInput.fill(password);
  }

  async clkLoginBtn() {
    await this.loginBtn.click();
  }

  // we can combine multiple Actions in single function
  // This represent, function calls another function concept.

  async performLogin(username: string, password: string) {
    await this.clkLoginLink();
    await this.enterUserName(username);
    await this.enterPassword(password);
    await this.clkLoginBtn();
  }
}
