
      import React from 'react';
      import ReactDOM from 'react-dom';
      import { Area } from '@evershop/evershop/components/common';
      import {HydrateFrontStore} from '@evershop/evershop/components/common';
      
import e76828565390324631f531591d660e05a from 'file:///D:/My%20Software/Playwright%20Automation/PlayWright_Automation_PavanKumar/EverShop/node_modules/@evershop/evershop/dist/modules/catalog/pages/frontStore/all/SearchBox.js';
import e1deecad992b92a0f71c3ac117873fc60 from 'file:///D:/My%20Software/Playwright%20Automation/PlayWright_Automation_PavanKumar/EverShop/node_modules/@evershop/evershop/dist/modules/checkout/pages/frontStore/all/MiniCart.js';
import e079e3d1f77bde6129aafe5bda759fbcb from 'file:///D:/My%20Software/Playwright%20Automation/PlayWright_Automation_PavanKumar/EverShop/node_modules/@evershop/evershop/dist/modules/checkout/pages/frontStore/cart/ShoppingCart.js';
import e9d7cba2452994a841250fe634a073a51 from 'file:///D:/My%20Software/Playwright%20Automation/PlayWright_Automation_PavanKumar/EverShop/node_modules/@evershop/evershop/dist/modules/checkout/pages/frontStore/cart/Summary.js';
import eb51ce73395f1689a8f91558b2eb820a3 from 'file:///D:/My%20Software/Playwright%20Automation/PlayWright_Automation_PavanKumar/EverShop/node_modules/@evershop/evershop/dist/modules/cms/pages/frontStore/all/Breadcrumb.js';
import e41b3adb39567d492a7ed080dbe5448b9 from 'file:///D:/My%20Software/Playwright%20Automation/PlayWright_Automation_PavanKumar/EverShop/node_modules/@evershop/evershop/dist/modules/cms/pages/frontStore/all/Footer.js';
import ea061b6fb002bd9267b536f96d2d84a7c from 'file:///D:/My%20Software/Playwright%20Automation/PlayWright_Automation_PavanKumar/EverShop/node_modules/@evershop/evershop/dist/modules/cms/pages/frontStore/all/HeadTags.js';
import eb7937e1a9f4b44b76cb878bb9467cbce from 'file:///D:/My%20Software/Playwright%20Automation/PlayWright_Automation_PavanKumar/EverShop/node_modules/@evershop/evershop/dist/modules/cms/pages/frontStore/all/Layout.js';
import ee57ba5c6e83b86b4d27abe04eb49fcb5 from 'file:///D:/My%20Software/Playwright%20Automation/PlayWright_Automation_PavanKumar/EverShop/node_modules/@evershop/evershop/dist/modules/cms/pages/frontStore/all/Logo.js';
import e941c60a91438bd1f96acf6859d37629f from 'file:///D:/My%20Software/Playwright%20Automation/PlayWright_Automation_PavanKumar/EverShop/node_modules/@evershop/evershop/dist/modules/cms/pages/frontStore/all/Notification.js';
import e029a07ee0cf55e7a133ce446bfacb5d5 from 'file:///D:/My%20Software/Playwright%20Automation/PlayWright_Automation_PavanKumar/EverShop/node_modules/@evershop/evershop/dist/modules/customer/pages/frontStore/all/UserIcon.js';
import e2ea3fb0d6563b32753a0ca95a30b2cab from 'file:///D:/My%20Software/Playwright%20Automation/PlayWright_Automation_PavanKumar/EverShop/node_modules/@evershop/evershop/dist/modules/promotion/pages/frontStore/cart/Coupon.js';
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
    e079e3d1f77bde6129aafe5bda759fbcb: {
      id: 'e079e3d1f77bde6129aafe5bda759fbcb',
      sortOrder: 10,
      component: { default: e079e3d1f77bde6129aafe5bda759fbcb }
    },
    eb51ce73395f1689a8f91558b2eb820a3: {
      id: 'eb51ce73395f1689a8f91558b2eb820a3',
      sortOrder: 0,
      component: { default: eb51ce73395f1689a8f91558b2eb820a3 }
    }
  },
  shoppingCartRight: {
    e9d7cba2452994a841250fe634a073a51: {
      id: 'e9d7cba2452994a841250fe634a073a51',
      sortOrder: 10,
      component: { default: e9d7cba2452994a841250fe634a073a51 }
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
  shoppingCartLeft: {
    e2ea3fb0d6563b32753a0ca95a30b2cab: {
      id: 'e2ea3fb0d6563b32753a0ca95a30b2cab',
      sortOrder: 20,
      component: { default: e2ea3fb0d6563b32753a0ca95a30b2cab }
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