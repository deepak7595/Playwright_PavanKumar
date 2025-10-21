// its a kind of building blocks.. We should put all the locators inside it. which we can use it, when its required.. 
// To use this, we have to import this in another test file. 

export const subscriptionLocators = {

    // Syntax
    //DescriptionName: 

    navSignup: '.self-center',


    //as const is should be present, that will handle the different data type we use in single locator.

    //signup
    linkCreateAccount:{role: 'link' as const, name: 'Create an account'},
    linkEnterEmail:{role: 'textbox' as const, name: 'Email'},


    //Sample for 3 parameters. it exactly for when we get some boolean values in the locators... 

    verifyEmail:{role: 'link' as const, name: 'test', exact : true},
    



};
