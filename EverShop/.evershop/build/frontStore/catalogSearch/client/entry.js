
      import React from 'react';
      import ReactDOM from 'react-dom';
      import { Area } from '@evershop/evershop/components/common';
      import {HydrateFrontStore} from '@evershop/evershop/components/common';
      
import e76828565390324631f531591d660e05a from 'file:///D:/My%20Software/Playwright%20Automation/PlayWright_Automation_PavanKumar/EverShop/node_modules/@evershop/evershop/dist/modules/catalog/pages/frontStore/all/SearchBox.js';
import ed4e113f1747d96c51faa5db4a7d49795 from 'file:///D:/My%20Software/Playwright%20Automation/PlayWright_Automation_PavanKumar/EverShop/node_modules/@evershop/evershop/dist/modules/catalog/pages/frontStore/catalogSearch/General.js';
import e58a1865d8768839efe399db975623e78 from 'file:///D:/My%20Software/Playwright%20Automation/PlayWright_Automation_PavanKumar/EverShop/node_modules/@evershop/evershop/dist/modules/catalog/pages/frontStore/catalogSearch/Pagination.js';
import e67f3d138d42ada0b8651978933d26c9a from 'file:///D:/My%20Software/Playwright%20Automation/PlayWright_Automation_PavanKumar/EverShop/node_modules/@evershop/evershop/dist/modules/catalog/pages/frontStore/catalogSearch/Products.js';
import e309917189b0b7e6a8a9b9d129d7a12c8 from 'file:///D:/My%20Software/Playwright%20Automation/PlayWright_Automation_PavanKumar/EverShop/node_modules/@evershop/evershop/dist/modules/catalog/pages/frontStore/catalogSearch/SearchPage.js';
import e24c9ca95dba4a4bc5b67df9d7b785004 from 'file:///D:/My%20Software/Playwright%20Automation/PlayWright_Automation_PavanKumar/EverShop/node_modules/@evershop/evershop/dist/modules/catalog/pages/frontStore/catalogSearch/Sorting.js';
import e1deecad992b92a0f71c3ac117873fc60 from 'file:///D:/My%20Software/Playwright%20Automation/PlayWright_Automation_PavanKumar/EverShop/node_modules/@evershop/evershop/dist/modules/checkout/pages/frontStore/all/MiniCart.js';
import eb51ce73395f1689a8f91558b2eb820a3 from 'file:///D:/My%20Software/Playwright%20Automation/PlayWright_Automation_PavanKumar/EverShop/node_modules/@evershop/evershop/dist/modules/cms/pages/frontStore/all/Breadcrumb.js';
import e41b3adb39567d492a7ed080dbe5448b9 from 'file:///D:/My%20Software/Playwright%20Automation/PlayWright_Automation_PavanKumar/EverShop/node_modules/@evershop/evershop/dist/modules/cms/pages/frontStore/all/Footer.js';
import ea061b6fb002bd9267b536f96d2d84a7c from 'file:///D:/My%20Software/Playwright%20Automation/PlayWright_Automation_PavanKumar/EverShop/node_modules/@evershop/evershop/dist/modules/cms/pages/frontStore/all/HeadTags.js';
import eb7937e1a9f4b44b76cb878bb9467cbce from 'file:///D:/My%20Software/Playwright%20Automation/PlayWright_Automation_PavanKumar/EverShop/node_modules/@evershop/evershop/dist/modules/cms/pages/frontStore/all/Layout.js';
import ee57ba5c6e83b86b4d27abe04eb49fcb5 from 'file:///D:/My%20Software/Playwright%20Automation/PlayWright_Automation_PavanKumar/EverShop/node_modules/@evershop/evershop/dist/modules/cms/pages/frontStore/all/Logo.js';
import e941c60a91438bd1f96acf6859d37629f from 'file:///D:/My%20Software/Playwright%20Automation/PlayWright_Automation_PavanKumar/EverShop/node_modules/@evershop/evershop/dist/modules/cms/pages/frontStore/all/Notification.js';
import e029a07ee0cf55e7a133ce446bfacb5d5 from 'file:///D:/My%20Software/Playwright%20Automation/PlayWright_Automation_PavanKumar/EverShop/node_modules/@evershop/evershop/dist/modules/customer/pages/frontStore/all/UserIcon.js';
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
    ed4e113f1747d96c51faa5db4a7d49795: {
      id: 'ed4e113f1747d96c51faa5db4a7d49795',
      sortOrder: 5,
      component: { default: ed4e113f1747d96c51faa5db4a7d49795 }
    },
    e309917189b0b7e6a8a9b9d129d7a12c8: {
      id: 'e309917189b0b7e6a8a9b9d129d7a12c8',
      sortOrder: 10,
      component: { default: e309917189b0b7e6a8a9b9d129d7a12c8 }
    },
    eb51ce73395f1689a8f91558b2eb820a3: {
      id: 'eb51ce73395f1689a8f91558b2eb820a3',
      sortOrder: 0,
      component: { default: eb51ce73395f1689a8f91558b2eb820a3 }
    }
  },
  oneColumn: {
    e58a1865d8768839efe399db975623e78: {
      id: 'e58a1865d8768839efe399db975623e78',
      sortOrder: 30,
      component: { default: e58a1865d8768839efe399db975623e78 }
    },
    e67f3d138d42ada0b8651978933d26c9a: {
      id: 'e67f3d138d42ada0b8651978933d26c9a',
      sortOrder: 25,
      component: { default: e67f3d138d42ada0b8651978933d26c9a }
    },
    e24c9ca95dba4a4bc5b67df9d7b785004: {
      id: 'e24c9ca95dba4a4bc5b67df9d7b785004',
      sortOrder: 15,
      component: { default: e24c9ca95dba4a4bc5b67df9d7b785004 }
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