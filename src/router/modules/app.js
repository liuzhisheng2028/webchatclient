// +---------------------------------------------------------------------
// | CRMEB [ CRMEB赋能开发者，助力企业发展 ]
// +---------------------------------------------------------------------
// | Copyright (c) 2016~2021 https://www.crmeb.com All rights reserved.
// +---------------------------------------------------------------------
// | Licensed CRMEB并不是自由软件，未经许可不能去掉CRMEB相关版权
// +---------------------------------------------------------------------
// | Author: CRMEB Team <admin@crmeb.com>
// +---------------------------------------------------------------------

import BasicLayout from "@/components/main";

const meta = {
    auth: true
};

const pre = "app_";

export default {
    path: "/admin/app",
    name: "app",
    header: "app",
    redirect: {
        name: `${pre}index`
    },
    meta,
    component: BasicLayout,
    children: [
        {
            path: "index",
            name: `${pre}index`,
            meta: {
                title: "应用管理"
            },
            component: () => import("@/pages/app/index")
        }
    ]
};
