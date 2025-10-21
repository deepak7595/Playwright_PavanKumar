import { Page, Locator } from "playwright/test";

export class homePage {
  private readonly page: Page;
  private readonly productsList: Locator;
  private readonly addToCart: Locator;
  private readonly cartlink : Locator;


  constructor(page: Page) {
    this.page = page;
    this.productsList = this.page.locator(".card-title"); // its just a locator
    this.addToCart = this.page.locator("//a[text()='Add to cart']");
    this.cartlink = this.page.locator("#cartur")
  }

  async searchProduct(searchItem: string) {
    const allProductLocator = await this.productsList.all(); // from the locator, we get all the product locators

    for (let product of allProductLocator) {
      const name = await product.textContent(); // from the locator, we are extracting the context of the locator

      if (name?.trim() === searchItem) {
        await product.click();
        break;
      }
    }

    // Handling alert/dialogue
    this.page.once("dialog", async (dialog) => {
      if (dialog.message().includes("added")) {
        await dialog.accept();
      }
    });
  }

  // Navigate to cart
  async addToCartBtn() {
    await this.addToCart.click();
  }

  async addToCartLink(){
    await this.cartlink.click();
  }
}
