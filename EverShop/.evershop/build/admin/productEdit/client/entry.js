
      import React from 'react';
      import ReactDOM from 'react-dom';
      import { Area } from '@evershop/evershop/components/common';
      import {HydrateAdmin} from '@evershop/evershop/components/common';
      
import e9e7bf6ca98cfc03e796b4c1e7248b217 from 'file:///D:/My%20Software/Playwright%20Automation/PlayWright_Automation_PavanKumar/EverShop/node_modules/@evershop/evershop/dist/modules/auth/pages/admin/all/AdminUser.js';
import eefd155c08efa0ced43348338f1268088 from 'file:///D:/My%20Software/Playwright%20Automation/PlayWright_Automation_PavanKumar/EverShop/node_modules/@evershop/evershop/dist/modules/catalog/pages/admin/all/CatalogMenuGroup.js';
import e92b01977875e72aeab6f39a4d1b7fe5a from 'file:///D:/My%20Software/Playwright%20Automation/PlayWright_Automation_PavanKumar/EverShop/node_modules/@evershop/evershop/dist/modules/catalog/pages/admin/all/NewProductQuickLink.js';
import e3dec8ae38e1ebcbf46cca358dad54ad8 from 'file:///D:/My%20Software/Playwright%20Automation/PlayWright_Automation_PavanKumar/EverShop/node_modules/@evershop/evershop/dist/modules/catalog/pages/admin/productEdit/Collection.js';
import e1e3b6e6912d1099dbdd04e73eab953b2 from 'file:///D:/My%20Software/Playwright%20Automation/PlayWright_Automation_PavanKumar/EverShop/node_modules/@evershop/evershop/dist/modules/catalog/pages/admin/productEdit/ProductEditForm.js';
import ee26b30440b802ecbaa0a4d992342ceea from 'file:///D:/My%20Software/Playwright%20Automation/PlayWright_Automation_PavanKumar/EverShop/node_modules/@evershop/evershop/dist/modules/catalog/pages/admin/productEdit/VariantGroup.js';
import e890b99e234d3724947aaf84c2c841678 from 'file:///D:/My%20Software/Playwright%20Automation/PlayWright_Automation_PavanKumar/EverShop/node_modules/@evershop/evershop/dist/modules/catalog/pages/admin/productEdit+productNew/Attributes.js';
import ed23b517f4f18c0d6f7a6be5c43958780 from 'file:///D:/My%20Software/Playwright%20Automation/PlayWright_Automation_PavanKumar/EverShop/node_modules/@evershop/evershop/dist/modules/catalog/pages/admin/productEdit+productNew/FormContent.js';
import efe6105dc4fd12d58b8bc604753a75808 from 'file:///D:/My%20Software/Playwright%20Automation/PlayWright_Automation_PavanKumar/EverShop/node_modules/@evershop/evershop/dist/modules/catalog/pages/admin/productEdit+productNew/General.js';
import e3fd49b2371e9057158b46326be60e12e from 'file:///D:/My%20Software/Playwright%20Automation/PlayWright_Automation_PavanKumar/EverShop/node_modules/@evershop/evershop/dist/modules/catalog/pages/admin/productEdit+productNew/Inventory.js';
import e9a2beb94f814590bfc13e5e9d6e42dc4 from 'file:///D:/My%20Software/Playwright%20Automation/PlayWright_Automation_PavanKumar/EverShop/node_modules/@evershop/evershop/dist/modules/catalog/pages/admin/productEdit+productNew/Media.js';
import e75214a817104a09a63c12fa6b8114f59 from 'file:///D:/My%20Software/Playwright%20Automation/PlayWright_Automation_PavanKumar/EverShop/node_modules/@evershop/evershop/dist/modules/catalog/pages/admin/productEdit+productNew/PageHeading.js';
import edd48c1526aef67af6e399d2f5bef095f from 'file:///D:/My%20Software/Playwright%20Automation/PlayWright_Automation_PavanKumar/EverShop/node_modules/@evershop/evershop/dist/modules/catalog/pages/admin/productEdit+productNew/Seo.js';
import eddf07a5e53fdb7359ada031f3cf32fea from 'file:///D:/My%20Software/Playwright%20Automation/PlayWright_Automation_PavanKumar/EverShop/node_modules/@evershop/evershop/dist/modules/catalog/pages/admin/productEdit+productNew/Status.js';
import e5af4baed1d7e1b50f964a0599972dcdc from 'file:///D:/My%20Software/Playwright%20Automation/PlayWright_Automation_PavanKumar/EverShop/node_modules/@evershop/evershop/dist/modules/checkout/pages/admin/all/ShippingSettingMenu.js';
import ee59430655eb2c6587ef44419bbc9f2c5 from 'file:///D:/My%20Software/Playwright%20Automation/PlayWright_Automation_PavanKumar/EverShop/node_modules/@evershop/evershop/dist/modules/cms/pages/admin/all/CmsMenuGroup.js';
import e01027d360564b6c85434de207fdf6430 from 'file:///D:/My%20Software/Playwright%20Automation/PlayWright_Automation_PavanKumar/EverShop/node_modules/@evershop/evershop/dist/modules/cms/pages/admin/all/CopyRight.js';
import e80bbda021be445d05d90e1b5b2d0965f from 'file:///D:/My%20Software/Playwright%20Automation/PlayWright_Automation_PavanKumar/EverShop/node_modules/@evershop/evershop/dist/modules/cms/pages/admin/all/Layout.js';
import e61b88e02d0b74d19c26175fbeff06364 from 'file:///D:/My%20Software/Playwright%20Automation/PlayWright_Automation_PavanKumar/EverShop/node_modules/@evershop/evershop/dist/modules/cms/pages/admin/all/Logo.js';
import eb2e28767628f51f3a23fb768a92dfc0b from 'file:///D:/My%20Software/Playwright%20Automation/PlayWright_Automation_PavanKumar/EverShop/node_modules/@evershop/evershop/dist/modules/cms/pages/admin/all/Meta.js';
import e8c7e895276b3fc177808e4b3bd2f400d from 'file:///D:/My%20Software/Playwright%20Automation/PlayWright_Automation_PavanKumar/EverShop/node_modules/@evershop/evershop/dist/modules/cms/pages/admin/all/Navigation.js';
import e24858ebb5f6da6d3198e6458a815afa3 from 'file:///D:/My%20Software/Playwright%20Automation/PlayWright_Automation_PavanKumar/EverShop/node_modules/@evershop/evershop/dist/modules/cms/pages/admin/all/Notification.js';
import e096708134f29a23bf351769e0d2c69ff from 'file:///D:/My%20Software/Playwright%20Automation/PlayWright_Automation_PavanKumar/EverShop/node_modules/@evershop/evershop/dist/modules/cms/pages/admin/all/QuickLinks.js';
import ef0e4e5cd256ff3bbc959b46c5a0c0f71 from 'file:///D:/My%20Software/Playwright%20Automation/PlayWright_Automation_PavanKumar/EverShop/node_modules/@evershop/evershop/dist/modules/cms/pages/admin/all/SearchBox.js';
import e6973130e8afef3af60d431cbdf813551 from 'file:///D:/My%20Software/Playwright%20Automation/PlayWright_Automation_PavanKumar/EverShop/node_modules/@evershop/evershop/dist/modules/cms/pages/admin/all/Version.js';
import ee9e11b103a92835b1a696c682b58925d from 'file:///D:/My%20Software/Playwright%20Automation/PlayWright_Automation_PavanKumar/EverShop/node_modules/@evershop/evershop/dist/modules/customer/pages/admin/all/CustomerMenuGroup.js';
import eec06b1ee8dd676c3c221ebe5bfa4fc76 from 'file:///D:/My%20Software/Playwright%20Automation/PlayWright_Automation_PavanKumar/EverShop/node_modules/@evershop/evershop/dist/modules/oms/pages/admin/all/OmsMenuGroup.js';
import e719de04e43b9e559dac5216d46f948ed from 'file:///D:/My%20Software/Playwright%20Automation/PlayWright_Automation_PavanKumar/EverShop/node_modules/@evershop/evershop/dist/modules/promotion/pages/admin/all/CouponMenuGroup.js';
import ed7235026210fac83964eee60818d9f96 from 'file:///D:/My%20Software/Playwright%20Automation/PlayWright_Automation_PavanKumar/EverShop/node_modules/@evershop/evershop/dist/modules/promotion/pages/admin/all/NewCouponQuickLink.js';
import e6ac88e252a2d4b4866f12f8222a5446a from 'file:///D:/My%20Software/Playwright%20Automation/PlayWright_Automation_PavanKumar/EverShop/node_modules/@evershop/evershop/dist/modules/setting/pages/admin/all/PaymentSettingMenu.js';
import e32d06ae3cf40ac369b5a86325e11b730 from 'file:///D:/My%20Software/Playwright%20Automation/PlayWright_Automation_PavanKumar/EverShop/node_modules/@evershop/evershop/dist/modules/setting/pages/admin/all/SettingMenuGroup.js';
import e4e088ffb18cadc52c07d8062565781b5 from 'file:///D:/My%20Software/Playwright%20Automation/PlayWright_Automation_PavanKumar/EverShop/node_modules/@evershop/evershop/dist/modules/setting/pages/admin/all/StoreSettingMenu.js';
import efc5c5b188786549ba4de6c540d245e95 from 'file:///D:/My%20Software/Playwright%20Automation/PlayWright_Automation_PavanKumar/EverShop/node_modules/@evershop/evershop/dist/modules/tax/pages/admin/all/TaxSettingMenu.js';
import collection_products from 'file:///D:/My%20Software/Playwright%20Automation/PlayWright_Automation_PavanKumar/EverShop/node_modules/@evershop/evershop/dist/components/admin/widgets/CollectionProductsSetting.js';
import text_block from 'file:///D:/My%20Software/Playwright%20Automation/PlayWright_Automation_PavanKumar/EverShop/node_modules/@evershop/evershop/dist/components/admin/widgets/TextBlockSetting.js';
import basic_menu from 'file:///D:/My%20Software/Playwright%20Automation/PlayWright_Automation_PavanKumar/EverShop/node_modules/@evershop/evershop/dist/components/admin/widgets/BasicMenuSetting.js';
Area.defaultProps.components = {
  header: {
    e9e7bf6ca98cfc03e796b4c1e7248b217: {
      id: 'e9e7bf6ca98cfc03e796b4c1e7248b217',
      sortOrder: 50,
      component: { default: e9e7bf6ca98cfc03e796b4c1e7248b217 }
    },
    e61b88e02d0b74d19c26175fbeff06364: {
      id: 'e61b88e02d0b74d19c26175fbeff06364',
      sortOrder: 10,
      component: { default: e61b88e02d0b74d19c26175fbeff06364 }
    },
    ef0e4e5cd256ff3bbc959b46c5a0c0f71: {
      id: 'ef0e4e5cd256ff3bbc959b46c5a0c0f71',
      sortOrder: 20,
      component: { default: ef0e4e5cd256ff3bbc959b46c5a0c0f71 }
    }
  },
  adminMenu: {
    eefd155c08efa0ced43348338f1268088: {
      id: 'eefd155c08efa0ced43348338f1268088',
      sortOrder: 20,
      component: { default: eefd155c08efa0ced43348338f1268088 }
    },
    ee59430655eb2c6587ef44419bbc9f2c5: {
      id: 'ee59430655eb2c6587ef44419bbc9f2c5',
      sortOrder: 60,
      component: { default: ee59430655eb2c6587ef44419bbc9f2c5 }
    },
    e096708134f29a23bf351769e0d2c69ff: {
      id: 'e096708134f29a23bf351769e0d2c69ff',
      sortOrder: 10,
      component: { default: e096708134f29a23bf351769e0d2c69ff }
    },
    ee9e11b103a92835b1a696c682b58925d: {
      id: 'ee9e11b103a92835b1a696c682b58925d',
      sortOrder: 40,
      component: { default: ee9e11b103a92835b1a696c682b58925d }
    },
    eec06b1ee8dd676c3c221ebe5bfa4fc76: {
      id: 'eec06b1ee8dd676c3c221ebe5bfa4fc76',
      sortOrder: 30,
      component: { default: eec06b1ee8dd676c3c221ebe5bfa4fc76 }
    },
    e719de04e43b9e559dac5216d46f948ed: {
      id: 'e719de04e43b9e559dac5216d46f948ed',
      sortOrder: 50,
      component: { default: e719de04e43b9e559dac5216d46f948ed }
    },
    e32d06ae3cf40ac369b5a86325e11b730: {
      id: 'e32d06ae3cf40ac369b5a86325e11b730',
      sortOrder: 500,
      component: { default: e32d06ae3cf40ac369b5a86325e11b730 }
    }
  },
  quickLinks: {
    e92b01977875e72aeab6f39a4d1b7fe5a: {
      id: 'e92b01977875e72aeab6f39a4d1b7fe5a',
      sortOrder: 20,
      component: { default: e92b01977875e72aeab6f39a4d1b7fe5a }
    },
    ed7235026210fac83964eee60818d9f96: {
      id: 'ed7235026210fac83964eee60818d9f96',
      sortOrder: 30,
      component: { default: ed7235026210fac83964eee60818d9f96 }
    }
  },
  rightSide: {
    e3dec8ae38e1ebcbf46cca358dad54ad8: {
      id: 'e3dec8ae38e1ebcbf46cca358dad54ad8',
      sortOrder: 15,
      component: { default: e3dec8ae38e1ebcbf46cca358dad54ad8 }
    },
    e890b99e234d3724947aaf84c2c841678: {
      id: 'e890b99e234d3724947aaf84c2c841678',
      sortOrder: 30,
      component: { default: e890b99e234d3724947aaf84c2c841678 }
    },
    e3fd49b2371e9057158b46326be60e12e: {
      id: 'e3fd49b2371e9057158b46326be60e12e',
      sortOrder: 15,
      component: { default: e3fd49b2371e9057158b46326be60e12e }
    },
    eddf07a5e53fdb7359ada031f3cf32fea: {
      id: 'eddf07a5e53fdb7359ada031f3cf32fea',
      sortOrder: 10,
      component: { default: eddf07a5e53fdb7359ada031f3cf32fea }
    }
  },
  content: {
    e1e3b6e6912d1099dbdd04e73eab953b2: {
      id: 'e1e3b6e6912d1099dbdd04e73eab953b2',
      sortOrder: 10,
      component: { default: e1e3b6e6912d1099dbdd04e73eab953b2 }
    },
    e75214a817104a09a63c12fa6b8114f59: {
      id: 'e75214a817104a09a63c12fa6b8114f59',
      sortOrder: 5,
      component: { default: e75214a817104a09a63c12fa6b8114f59 }
    }
  },
  leftSide: {
    ee26b30440b802ecbaa0a4d992342ceea: {
      id: 'ee26b30440b802ecbaa0a4d992342ceea',
      sortOrder: 70,
      component: { default: ee26b30440b802ecbaa0a4d992342ceea }
    },
    efe6105dc4fd12d58b8bc604753a75808: {
      id: 'efe6105dc4fd12d58b8bc604753a75808',
      sortOrder: 10,
      component: { default: efe6105dc4fd12d58b8bc604753a75808 }
    },
    e9a2beb94f814590bfc13e5e9d6e42dc4: {
      id: 'e9a2beb94f814590bfc13e5e9d6e42dc4',
      sortOrder: 15,
      component: { default: e9a2beb94f814590bfc13e5e9d6e42dc4 }
    },
    edd48c1526aef67af6e399d2f5bef095f: {
      id: 'edd48c1526aef67af6e399d2f5bef095f',
      sortOrder: 60,
      component: { default: edd48c1526aef67af6e399d2f5bef095f }
    }
  },
  productForm: {
    ed23b517f4f18c0d6f7a6be5c43958780: {
      id: 'ed23b517f4f18c0d6f7a6be5c43958780',
      sortOrder: 10,
      component: { default: ed23b517f4f18c0d6f7a6be5c43958780 }
    }
  },
  settingPageMenu: {
    e5af4baed1d7e1b50f964a0599972dcdc: {
      id: 'e5af4baed1d7e1b50f964a0599972dcdc',
      sortOrder: 15,
      component: { default: e5af4baed1d7e1b50f964a0599972dcdc }
    },
    e6ac88e252a2d4b4866f12f8222a5446a: {
      id: 'e6ac88e252a2d4b4866f12f8222a5446a',
      sortOrder: 10,
      component: { default: e6ac88e252a2d4b4866f12f8222a5446a }
    },
    e4e088ffb18cadc52c07d8062565781b5: {
      id: 'e4e088ffb18cadc52c07d8062565781b5',
      sortOrder: 5,
      component: { default: e4e088ffb18cadc52c07d8062565781b5 }
    },
    efc5c5b188786549ba4de6c540d245e95: {
      id: 'efc5c5b188786549ba4de6c540d245e95',
      sortOrder: 20,
      component: { default: efc5c5b188786549ba4de6c540d245e95 }
    }
  },
  footerLeft: {
    e01027d360564b6c85434de207fdf6430: {
      id: 'e01027d360564b6c85434de207fdf6430',
      sortOrder: 10,
      component: { default: e01027d360564b6c85434de207fdf6430 }
    },
    e6973130e8afef3af60d431cbdf813551: {
      id: 'e6973130e8afef3af60d431cbdf813551',
      sortOrder: 20,
      component: { default: e6973130e8afef3af60d431cbdf813551 }
    }
  },
  body: {
    e80bbda021be445d05d90e1b5b2d0965f: {
      id: 'e80bbda021be445d05d90e1b5b2d0965f',
      sortOrder: 10,
      component: { default: e80bbda021be445d05d90e1b5b2d0965f }
    },
    e24858ebb5f6da6d3198e6458a815afa3: {
      id: 'e24858ebb5f6da6d3198e6458a815afa3',
      sortOrder: 10,
      component: { default: e24858ebb5f6da6d3198e6458a815afa3 }
    }
  },
  head: {
    eb2e28767628f51f3a23fb768a92dfc0b: {
      id: 'eb2e28767628f51f3a23fb768a92dfc0b',
      sortOrder: 5,
      component: { default: eb2e28767628f51f3a23fb768a92dfc0b }
    }
  },
  adminNavigation: {
    e8c7e895276b3fc177808e4b3bd2f400d: {
      id: 'e8c7e895276b3fc177808e4b3bd2f400d',
      sortOrder: 10,
      component: { default: e8c7e895276b3fc177808e4b3bd2f400d }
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
        React.createElement(HydrateAdmin, null),
        document.getElementById('app')
      );