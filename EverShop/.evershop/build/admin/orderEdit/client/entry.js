
      import React from 'react';
      import ReactDOM from 'react-dom';
      import { Area } from '@evershop/evershop/components/common';
      import {HydrateAdmin} from '@evershop/evershop/components/common';
      
import e9e7bf6ca98cfc03e796b4c1e7248b217 from 'file:///D:/My%20Software/Playwright%20Automation/PlayWright_Automation_PavanKumar/EverShop/node_modules/@evershop/evershop/dist/modules/auth/pages/admin/all/AdminUser.js';
import eefd155c08efa0ced43348338f1268088 from 'file:///D:/My%20Software/Playwright%20Automation/PlayWright_Automation_PavanKumar/EverShop/node_modules/@evershop/evershop/dist/modules/catalog/pages/admin/all/CatalogMenuGroup.js';
import e92b01977875e72aeab6f39a4d1b7fe5a from 'file:///D:/My%20Software/Playwright%20Automation/PlayWright_Automation_PavanKumar/EverShop/node_modules/@evershop/evershop/dist/modules/catalog/pages/admin/all/NewProductQuickLink.js';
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
import e3e227a612c687c03e81de5c54a9103f5 from 'file:///D:/My%20Software/Playwright%20Automation/PlayWright_Automation_PavanKumar/EverShop/node_modules/@evershop/evershop/dist/modules/cod/pages/admin/orderEdit/CaptureButton.js';
import ee9e11b103a92835b1a696c682b58925d from 'file:///D:/My%20Software/Playwright%20Automation/PlayWright_Automation_PavanKumar/EverShop/node_modules/@evershop/evershop/dist/modules/customer/pages/admin/all/CustomerMenuGroup.js';
import eec06b1ee8dd676c3c221ebe5bfa4fc76 from 'file:///D:/My%20Software/Playwright%20Automation/PlayWright_Automation_PavanKumar/EverShop/node_modules/@evershop/evershop/dist/modules/oms/pages/admin/all/OmsMenuGroup.js';
import e0904f0a64e5f1452f0531ea753b22deb from 'file:///D:/My%20Software/Playwright%20Automation/PlayWright_Automation_PavanKumar/EverShop/node_modules/@evershop/evershop/dist/modules/oms/pages/admin/orderEdit/Activities.js';
import e34aefa4cf864911cdc708b4545cb267c from 'file:///D:/My%20Software/Playwright%20Automation/PlayWright_Automation_PavanKumar/EverShop/node_modules/@evershop/evershop/dist/modules/oms/pages/admin/orderEdit/AddTrackingButton.js';
import e19baa511fbdfafab4ea77623ba63591a from 'file:///D:/My%20Software/Playwright%20Automation/PlayWright_Automation_PavanKumar/EverShop/node_modules/@evershop/evershop/dist/modules/oms/pages/admin/orderEdit/CancelButton.js';
import e7d8ff00e93ebcf9ef138edaab28ad1d6 from 'file:///D:/My%20Software/Playwright%20Automation/PlayWright_Automation_PavanKumar/EverShop/node_modules/@evershop/evershop/dist/modules/oms/pages/admin/orderEdit/Customer.js';
import eb562910f9346ae3b2061a932adfb91be from 'file:///D:/My%20Software/Playwright%20Automation/PlayWright_Automation_PavanKumar/EverShop/node_modules/@evershop/evershop/dist/modules/oms/pages/admin/orderEdit/CustomerNotes.js';
import eaf4dbf27845b317b736612fa6a12e8d6 from 'file:///D:/My%20Software/Playwright%20Automation/PlayWright_Automation_PavanKumar/EverShop/node_modules/@evershop/evershop/dist/modules/oms/pages/admin/orderEdit/Items.js';
import ea053debffed00fdc23e663fd89f32c3b from 'file:///D:/My%20Software/Playwright%20Automation/PlayWright_Automation_PavanKumar/EverShop/node_modules/@evershop/evershop/dist/modules/oms/pages/admin/orderEdit/Layout.js';
import ec616954f92e8c241d447a85efb42635d from 'file:///D:/My%20Software/Playwright%20Automation/PlayWright_Automation_PavanKumar/EverShop/node_modules/@evershop/evershop/dist/modules/oms/pages/admin/orderEdit/MarkDeliveredButton.js';
import e31be2b4489d89778de91da4c24e85b23 from 'file:///D:/My%20Software/Playwright%20Automation/PlayWright_Automation_PavanKumar/EverShop/node_modules/@evershop/evershop/dist/modules/oms/pages/admin/orderEdit/PageHeading.js';
import e8c38a801981bb3dff4358409f744be27 from 'file:///D:/My%20Software/Playwright%20Automation/PlayWright_Automation_PavanKumar/EverShop/node_modules/@evershop/evershop/dist/modules/oms/pages/admin/orderEdit/Payment.js';
import e41a9923806de9a7cb60f73f53a133fca from 'file:///D:/My%20Software/Playwright%20Automation/PlayWright_Automation_PavanKumar/EverShop/node_modules/@evershop/evershop/dist/modules/oms/pages/admin/orderEdit/ShipButton.js';
import e08202401b6a18b78760ab3618f82a103 from 'file:///D:/My%20Software/Playwright%20Automation/PlayWright_Automation_PavanKumar/EverShop/node_modules/@evershop/evershop/dist/modules/oms/pages/admin/orderEdit/Status.js';
import e014f8c1d00b29b5404120144fcc0e460 from 'file:///D:/My%20Software/Playwright%20Automation/PlayWright_Automation_PavanKumar/EverShop/node_modules/@evershop/evershop/dist/modules/oms/pages/admin/orderEdit/TrackingButton.js';
import ecb00b1053249f0fc5eea4642d0ec86ba from 'file:///D:/My%20Software/Playwright%20Automation/PlayWright_Automation_PavanKumar/EverShop/node_modules/@evershop/evershop/dist/modules/paypal/pages/admin/orderEdit/PaypalCaptureButton.js';
import e14b6fadd9d0d37d82c3bad8fba3ab6df from 'file:///D:/My%20Software/Playwright%20Automation/PlayWright_Automation_PavanKumar/EverShop/node_modules/@evershop/evershop/dist/modules/stripe/pages/admin/orderEdit/StripeRefundButton.js';
import e719de04e43b9e559dac5216d46f948ed from 'file:///D:/My%20Software/Playwright%20Automation/PlayWright_Automation_PavanKumar/EverShop/node_modules/@evershop/evershop/dist/modules/promotion/pages/admin/all/CouponMenuGroup.js';
import ed7235026210fac83964eee60818d9f96 from 'file:///D:/My%20Software/Playwright%20Automation/PlayWright_Automation_PavanKumar/EverShop/node_modules/@evershop/evershop/dist/modules/promotion/pages/admin/all/NewCouponQuickLink.js';
import e6ac88e252a2d4b4866f12f8222a5446a from 'file:///D:/My%20Software/Playwright%20Automation/PlayWright_Automation_PavanKumar/EverShop/node_modules/@evershop/evershop/dist/modules/setting/pages/admin/all/PaymentSettingMenu.js';
import e32d06ae3cf40ac369b5a86325e11b730 from 'file:///D:/My%20Software/Playwright%20Automation/PlayWright_Automation_PavanKumar/EverShop/node_modules/@evershop/evershop/dist/modules/setting/pages/admin/all/SettingMenuGroup.js';
import e4e088ffb18cadc52c07d8062565781b5 from 'file:///D:/My%20Software/Playwright%20Automation/PlayWright_Automation_PavanKumar/EverShop/node_modules/@evershop/evershop/dist/modules/setting/pages/admin/all/StoreSettingMenu.js';
import ee5e68d09241b2e05428eb8accc47efc7 from 'file:///D:/My%20Software/Playwright%20Automation/PlayWright_Automation_PavanKumar/EverShop/node_modules/@evershop/evershop/dist/modules/stripe/pages/admin/orderEdit/StripeCaptureButton.js';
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
  orderPaymentActions: {
    e3e227a612c687c03e81de5c54a9103f5: {
      id: 'e3e227a612c687c03e81de5c54a9103f5',
      sortOrder: 10,
      component: { default: e3e227a612c687c03e81de5c54a9103f5 }
    },
    ecb00b1053249f0fc5eea4642d0ec86ba: {
      id: 'ecb00b1053249f0fc5eea4642d0ec86ba',
      sortOrder: 10,
      component: { default: ecb00b1053249f0fc5eea4642d0ec86ba }
    },
    e14b6fadd9d0d37d82c3bad8fba3ab6df: {
      id: 'e14b6fadd9d0d37d82c3bad8fba3ab6df',
      sortOrder: 10,
      component: { default: e14b6fadd9d0d37d82c3bad8fba3ab6df }
    },
    ee5e68d09241b2e05428eb8accc47efc7: {
      id: 'ee5e68d09241b2e05428eb8accc47efc7',
      sortOrder: 10,
      component: { default: ee5e68d09241b2e05428eb8accc47efc7 }
    }
  },
  leftSide: {
    e0904f0a64e5f1452f0531ea753b22deb: {
      id: 'e0904f0a64e5f1452f0531ea753b22deb',
      sortOrder: 30,
      component: { default: e0904f0a64e5f1452f0531ea753b22deb }
    },
    eaf4dbf27845b317b736612fa6a12e8d6: {
      id: 'eaf4dbf27845b317b736612fa6a12e8d6',
      sortOrder: 10,
      component: { default: eaf4dbf27845b317b736612fa6a12e8d6 }
    },
    e8c38a801981bb3dff4358409f744be27: {
      id: 'e8c38a801981bb3dff4358409f744be27',
      sortOrder: 20,
      component: { default: e8c38a801981bb3dff4358409f744be27 }
    }
  },
  order_actions: {
    e34aefa4cf864911cdc708b4545cb267c: {
      id: 'e34aefa4cf864911cdc708b4545cb267c',
      sortOrder: 5,
      component: { default: e34aefa4cf864911cdc708b4545cb267c }
    },
    ec616954f92e8c241d447a85efb42635d: {
      id: 'ec616954f92e8c241d447a85efb42635d',
      sortOrder: 10,
      component: { default: ec616954f92e8c241d447a85efb42635d }
    },
    e41a9923806de9a7cb60f73f53a133fca: {
      id: 'e41a9923806de9a7cb60f73f53a133fca',
      sortOrder: 10,
      component: { default: e41a9923806de9a7cb60f73f53a133fca }
    },
    e014f8c1d00b29b5404120144fcc0e460: {
      id: 'e014f8c1d00b29b5404120144fcc0e460',
      sortOrder: 15,
      component: { default: e014f8c1d00b29b5404120144fcc0e460 }
    }
  },
  pageHeadingRight: {
    e19baa511fbdfafab4ea77623ba63591a: {
      id: 'e19baa511fbdfafab4ea77623ba63591a',
      sortOrder: 35,
      component: { default: e19baa511fbdfafab4ea77623ba63591a }
    }
  },
  rightSide: {
    e7d8ff00e93ebcf9ef138edaab28ad1d6: {
      id: 'e7d8ff00e93ebcf9ef138edaab28ad1d6',
      sortOrder: 15,
      component: { default: e7d8ff00e93ebcf9ef138edaab28ad1d6 }
    },
    eb562910f9346ae3b2061a932adfb91be: {
      id: 'eb562910f9346ae3b2061a932adfb91be',
      sortOrder: 10,
      component: { default: eb562910f9346ae3b2061a932adfb91be }
    }
  },
  content: {
    ea053debffed00fdc23e663fd89f32c3b: {
      id: 'ea053debffed00fdc23e663fd89f32c3b',
      sortOrder: 10,
      component: { default: ea053debffed00fdc23e663fd89f32c3b }
    },
    e31be2b4489d89778de91da4c24e85b23: {
      id: 'e31be2b4489d89778de91da4c24e85b23',
      sortOrder: 5,
      component: { default: e31be2b4489d89778de91da4c24e85b23 }
    }
  },
  pageHeadingLeft: {
    e08202401b6a18b78760ab3618f82a103: {
      id: 'e08202401b6a18b78760ab3618f82a103',
      sortOrder: 200,
      component: { default: e08202401b6a18b78760ab3618f82a103 }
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