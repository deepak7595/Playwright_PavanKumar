import { Locator, Page } from "playwright/test";

export class cartPage{
    private readonly page : Page;
    private readonly productNameInCart : Locator;


    constructor (page : Page){
        this.page = page;
        this.productNameInCart = this.page.locator("#tbodyid tr td:nth-child(2)");  // its just locator

    }



    async checkProduct(productName : string): Promise<boolean>{
        const porducts = await this.productNameInCart.all();  // from the locator, we fetch all the items present in the table

        for (let product   of  porducts){
            const name = await product.textContent();  // extracting the context
            if(name === productName){
                return true;
            }
        }
        return false;

    }


}