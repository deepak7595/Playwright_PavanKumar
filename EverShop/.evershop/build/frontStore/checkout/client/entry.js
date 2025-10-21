
      import React from 'react';
      import ReactDOM from 'react-dom';
      import { Area } from '@evershop/evershop/components/common';
      import {HydrateFrontStore} from '@evershop/evershop/components/common';
      
import e76828565390324631f531591d660e05a from 'file:///D:/My%20Software/Playwright%20Automation/PlayWright_Automation_PavanKumar/EverShop/node_modules/@evershop/evershop/dist/modules/catalog/pages/frontStore/all/SearchBox.js';
import e1deecad992b92a0f71c3ac117873fc60 from 'file:///D:/My%20Software/Playwright%20Automation/PlayWright_Automation_PavanKumar/EverShop/node_modules/@evershop/evershop/dist/modules/checkout/pages/frontStore/all/MiniCart.js';
import ed35cc200032fdb88b713cbbe7a904dea from 'file:///D:/My%20Software/Playwright%20Automation/PlayWright_Automation_PavanKumar/EverShop/node_modules/@evershop/evershop/dist/modules/checkout/pages/frontStore/checkout/Checkout.js';
import e40cd9258e666c0d589077e3b4b40074d from 'file:///D:/My%20Software/Playwright%20Automation/PlayWright_Automation_PavanKumar/EverShop/node_modules/@evershop/evershop/dist/modules/checkout/pages/frontStore/checkout/PaymentStep.js';
import ee4ae1db44072a2d67fc765b5ae196a53 from 'file:///D:/My%20Software/Playwright%20Automation/PlayWright_Automation_PavanKumar/EverShop/node_modules/@evershop/evershop/dist/modules/checkout/pages/frontStore/checkout/ShipmentStep.js';
import e1a709d5addf3ed07474eee1efe70bab6 from 'file:///D:/My%20Software/Playwright%20Automation/PlayWright_Automation_PavanKumar/EverShop/node_modules/@evershop/evershop/dist/modules/checkout/pages/frontStore/checkout/ShippingMethods.js';
import e14eba5523399773d7de184483a714898 from 'file:///D:/My%20Software/Playwright%20Automation/PlayWright_Automation_PavanKumar/EverShop/node_modules/@evershop/evershop/dist/modules/checkout/pages/frontStore/checkout/ShippingNote.js';
import ef3b4711c3991afa72230878f29f87967 from 'file:///D:/My%20Software/Playwright%20Automation/PlayWright_Automation_PavanKumar/EverShop/node_modules/@evershop/evershop/dist/modules/checkout/pages/frontStore/checkout/Summary.js';
import e19295c92ff7fc8e458b517dd845a4052 from 'file:///D:/My%20Software/Playwright%20Automation/PlayWright_Automation_PavanKumar/EverShop/node_modules/@evershop/evershop/dist/modules/checkout/pages/frontStore/checkout/SummaryMobile.js';
import eb51ce73395f1689a8f91558b2eb820a3 from 'file:///D:/My%20Software/Playwright%20Automation/PlayWright_Automation_PavanKumar/EverShop/node_modules/@evershop/evershop/dist/modules/cms/pages/frontStore/all/Breadcrumb.js';
import e41b3adb39567d492a7ed080dbe5448b9 from 'file:///D:/My%20Software/Playwright%20Automation/PlayWright_Automation_PavanKumar/EverShop/node_modules/@evershop/evershop/dist/modules/cms/pages/frontStore/all/Footer.js';
import ea061b6fb002bd9267b536f96d2d84a7c from 'file:///D:/My%20Software/Playwright%20Automation/PlayWright_Automation_PavanKumar/EverShop/node_modules/@evershop/evershop/dist/modules/cms/pages/frontStore/all/HeadTags.js';
import eb7937e1a9f4b44b76cb878bb9467cbce from 'file:///D:/My%20Software/Playwright%20Automation/PlayWright_Automation_PavanKumar/EverShop/node_modules/@evershop/evershop/dist/modules/cms/pages/frontStore/all/Layout.js';
import ee57ba5c6e83b86b4d27abe04eb49fcb5 from 'file:///D:/My%20Software/Playwright%20Automation/PlayWright_Automation_PavanKumar/EverShop/node_modules/@evershop/evershop/dist/modules/cms/pages/frontStore/all/Logo.js';
import e941c60a91438bd1f96acf6859d37629f from 'file:///D:/My%20Software/Playwright%20Automation/PlayWright_Automation_PavanKumar/EverShop/node_modules/@evershop/evershop/dist/modules/cms/pages/frontStore/all/Notification.js';
import e32848a5b228dff7563409c6e4b9c29f7 from 'file:///D:/My%20Software/Playwright%20Automation/PlayWright_Automation_PavanKumar/EverShop/node_modules/@evershop/evershop/dist/modules/cod/pages/frontStore/checkout/CashOnDelivery.js';
import e029a07ee0cf55e7a133ce446bfacb5d5 from 'file:///D:/My%20Software/Playwright%20Automation/PlayWright_Automation_PavanKumar/EverShop/node_modules/@evershop/evershop/dist/modules/customer/pages/frontStore/all/UserIcon.js';
import eadf22de9d9bdba399b4e0a9875b39873 from 'file:///D:/My%20Software/Playwright%20Automation/PlayWright_Automation_PavanKumar/EverShop/node_modules/@evershop/evershop/dist/modules/customer/pages/frontStore/checkout/CustomerInfoStep.js';
import e635cd416f7a4fca16ae877ae68381a14 from 'file:///D:/My%20Software/Playwright%20Automation/PlayWright_Automation_PavanKumar/EverShop/node_modules/@evershop/evershop/dist/modules/paypal/pages/frontStore/checkout/Paypal.js';
import e91a8cce0a57bebcb7bace2e407b7fcca from 'file:///D:/My%20Software/Playwright%20Automation/PlayWright_Automation_PavanKumar/EverShop/node_modules/@evershop/evershop/dist/modules/stripe/pages/frontStore/checkout/Stripe.js';
import collection_products from 'file:///D:/My%20Software/Playwright%20Automation/PlayWright_Automation_PavanKumar/EverShop/node_modules/@evershop/evershop/dist/components/frontStore/widgets/CollectionProducts.js';
import text_block from 'file:///D:/My%20Software/Playwright%20Automation/PlayWright_Automation_PavanKumar/EverShop/node_modules/@evershop/evershop/dist/components/frontStore/widgets/TextBlock.js';
import basic_menu from 'file:///D:/My%20Software/Playwright%20Automation/PlayWright_Automation_PavanKumar/EverShop/node_modules/@evershop/evershop/dist/components/frontStore/widgets/BasicMenu.js';
Area.defaultProps.components = {
  'icon-wrapper': {
    e76828565390324631f531591d660e05a: {
      id: 'e76828565390324631f531591d660e05a',
      sortOrder: 5,
      component: { default: e76828565390324631f531591d660e05a }
    },
    e1deecad992b92a0f71c3ac117873fc60: {
      id: 'e1deecad992b92a0f71c3ac117873fc60',
      sortOrder: 10,
      component: { default: e1deecad992b92a0f71c3ac117873fc60 }
    },
    e029a07ee0cf55e7a133ce446bfacb5d5: {
      id: 'e029a07ee0cf55e7a133ce446bfacb5d5',
      sortOrder: 30,
      component: { default: e029a07ee0cf55e7a133ce446bfacb5d5 }
    }
  },
  content: {
    ed35cc200032fdb88b713cbbe7a904dea: {
      id: 'ed35cc200032fdb88b713cbbe7a904dea',
      sortOrder: 10,
      component: { default: ed35cc200032fdb88b713cbbe7a904dea }
    },
    eb51ce73395f1689a8f91558b2eb820a3: {
      id: 'eb51ce73395f1689a8f91558b2eb820a3',
      sortOrder: 0,
      component: { default: eb51ce73395f1689a8f91558b2eb820a3 }
    }
  },
  checkoutSteps: {
    e40cd9258e666c0d589077e3b4b40074d: {
      id: 'e40cd9258e666c0d589077e3b4b40074d',
      sortOrder: 20,
      component: { default: e40cd9258e666c0d589077e3b4b40074d }
    },
    ee4ae1db44072a2d67fc765b5ae196a53: {
      id: 'ee4ae1db44072a2d67fc765b5ae196a53',
      sortOrder: 15,
      component: { default: ee4ae1db44072a2d67fc765b5ae196a53 }
    },
    eadf22de9d9bdba399b4e0a9875b39873: {
      id: 'eadf22de9d9bdba399b4e0a9875b39873',
      sortOrder: 10,
      component: { default: eadf22de9d9bdba399b4e0a9875b39873 }
    }
  },
  checkoutShippingAddressForm: {
    e1a709d5addf3ed07474eee1efe70bab6: {
      id: 'e1a709d5addf3ed07474eee1efe70bab6',
      sortOrder: 60,
      component: { default: e1a709d5addf3ed07474eee1efe70bab6 }
    }
  },
  checkoutSummary: {
    e14eba5523399773d7de184483a714898: {
      id: 'e14eba5523399773d7de184483a714898',
      sortOrder: 50,
      component: { default: e14eba5523399773d7de184483a714898 }
    }
  },
  checkoutPageRight: {
    ef3b4711c3991afa72230878f29f87967: {
      id: 'ef3b4711c3991afa72230878f29f87967',
      sortOrder: 10,
      component: { default: ef3b4711c3991afa72230878f29f87967 }
    }
  },
  beforePlaceOrderButton: {
    e19295c92ff7fc8e458b517dd845a4052: {
      id: 'e19295c92ff7fc8e458b517dd845a4052',
      sortOrder: 10,
      component: { default: e19295c92ff7fc8e458b517dd845a4052 }
    }
  },
  footer: {
    e41b3adb39567d492a7ed080dbe5448b9: {
      id: 'e41b3adb39567d492a7ed080dbe5448b9',
      sortOrder: 10,
      component: { default: e41b3adb39567d492a7ed080dbe5448b9 }
    }
  },
  head: {
    ea061b6fb002bd9267b536f96d2d84a7c: {
      id: 'ea061b6fb002bd9267b536f96d2d84a7c',
      sortOrder: 5,
      component: { default: ea061b6fb002bd9267b536f96d2d84a7c }
    }
  },
  body: {
    eb7937e1a9f4b44b76cb878bb9467cbce: {
      id: 'eb7937e1a9f4b44b76cb878bb9467cbce',
      sortOrder: 1,
      component: { default: eb7937e1a9f4b44b76cb878bb9467cbce }
    },
    e941c60a91438bd1f96acf6859d37629f: {
      id: 'e941c60a91438bd1f96acf6859d37629f',
      sortOrder: 10,
      component: { default: e941c60a91438bd1f96acf6859d37629f }
    }
  },
  header: {
    ee57ba5c6e83b86b4d27abe04eb49fcb5: {
      id: 'ee57ba5c6e83b86b4d27abe04eb49fcb5',
      sortOrder: 10,
      component: { default: ee57ba5c6e83b86b4d27abe04eb49fcb5 }
    }
  },
  checkoutPaymentMethodcod: {
    e32848a5b228dff7563409c6e4b9c29f7: {
      id: 'e32848a5b228dff7563409c6e4b9c29f7',
      sortOrder: 10,
      component: { default: e32848a5b228dff7563409c6e4b9c29f7 }
    }
  },
  checkoutPaymentMethodpaypal: {
    e635cd416f7a4fca16ae877ae68381a14: {
      id: 'e635cd416f7a4fca16ae877ae68381a14',
      sortOrder: 10,
      component: { default: e635cd416f7a4fca16ae877ae68381a14 }
    }
  },
  checkoutPaymentMethodstripe: {
    e91a8cce0a57bebcb7bace2e407b7fcca: {
      id: 'e91a8cce0a57bebcb7bace2e407b7fcca',
      sortOrder: 10,
      component: { default: e91a8cce0a57bebcb7bace2e407b7fcca }
    }
  },
  '*': {
    collection_products: {
      id: 'collection_products',
      sortOrder: 0,
      component: { default: collection_products }
    },
    text_block: {
      id: 'text_block',
      sortOrder: 0,
      component: { default: text_block }
    },
    basic_menu: {
      id: 'basic_menu',
      sortOrder: 0,
      component: { default: basic_menu }
    }
  }
} 
ReactDOM.hydrate(
        React.createElement(HydrateFrontStore, null),
        document.getElementById('app')
      );