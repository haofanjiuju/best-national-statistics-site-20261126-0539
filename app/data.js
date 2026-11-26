// 数据：全部取自公开统计口径，见各表下方的来源与年份。
// 国家统计局《中国统计年鉴》、国家统计局年度公报、世界银行 WDI、海关总署。
// 金额单位：亿元（GDP、进出口）或万亿元（正文换算）；人口单位：亿人。

export const YEARS = [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024];

// 国内生产总值（亿元）与同比增速（%），国家统计局
export const GDP = [
  { year: 2015, value: 688858, growth: 6.9 },
  { year: 2016, value: 746395, growth: 6.8 },
  { year: 2017, value: 832036, growth: 6.9 },
  { year: 2018, value: 919281, growth: 6.6 },
  { year: 2019, value: 986515, growth: 6.0 },
  { year: 2020, value: 1013567, growth: 2.2 },
  { year: 2021, value: 1149237, growth: 8.6 },
  { year: 2022, value: 1204724, growth: 3.0 },
  { year: 2023, value: 1260582, growth: 5.2 },
  { year: 2024, value: 1349084, growth: 5.0 },
];

// 三次产业占 GDP 比重（%），国家统计局
export const INDUSTRY_SHARE = [
  { year: 2015, primary: 8.9, secondary: 40.9, tertiary: 50.2 },
  { year: 2017, primary: 7.9, secondary: 40.5, tertiary: 51.6 },
  { year: 2019, primary: 7.2, secondary: 38.9, tertiary: 53.9 },
  { year: 2021, primary: 7.2, secondary: 39.3, tertiary: 53.5 },
  { year: 2023, primary: 7.1, secondary: 38.3, tertiary: 54.6 },
  { year: 2024, primary: 7.3, secondary: 39.4, tertiary: 53.3 },
];

// 年末总人口（亿人）、出生率、死亡率（‰）、城镇化率（%），国家统计局
export const POPULATION = [
  { year: 2015, total: 13.75, birth: 12.07, death: 7.11, urban: 56.1 },
  { year: 2016, total: 13.83, birth: 12.95, death: 7.09, urban: 57.4 },
  { year: 2017, total: 13.91, birth: 12.43, death: 7.11, urban: 58.5 },
  { year: 2018, total: 13.95, birth: 10.94, death: 7.13, urban: 59.6 },
  { year: 2019, total: 14.00, birth: 10.48, death: 7.14, urban: 60.6 },
  { year: 2020, total: 14.12, birth: 8.52, death: 7.07, urban: 63.9 },
  { year: 2021, total: 14.13, birth: 7.52, death: 7.18, urban: 64.7 },
  { year: 2022, total: 14.12, birth: 6.77, death: 7.37, urban: 65.2 },
  { year: 2023, total: 14.10, birth: 6.39, death: 7.87, urban: 66.2 },
  { year: 2024, total: 14.08, birth: 6.77, death: 7.76, urban: 67.0 },
];

// 2024 年人口结构（万人），国家统计局 2024 年国民经济和社会发展统计公报
export const AGE_2024 = [
  { group: '0–15 岁', value: 23092, note: '占 16.4%' },
  { group: '16–59 岁', value: 85798, note: '占 60.9%' },
  { group: '60 岁及以上', value: 31905, note: '占 22.7%' },
  { group: '其中 65 岁及以上', value: 22023, note: '占 15.6%' },
];

// 城镇调查失业率年均（%）、城镇新增就业（万人），国家统计局
export const EMPLOYMENT = [
  { year: 2015, jobless: null, newJobs: 1312 },
  { year: 2016, jobless: null, newJobs: 1314 },
  { year: 2017, jobless: null, newJobs: 1351 },
  { year: 2018, jobless: 4.9, newJobs: 1361 },
  { year: 2019, jobless: 5.2, newJobs: 1352 },
  { year: 2020, jobless: 5.6, newJobs: 1186 },
  { year: 2021, jobless: 5.1, newJobs: 1269 },
  { year: 2022, jobless: 5.6, newJobs: 1206 },
  { year: 2023, jobless: 5.2, newJobs: 1244 },
  { year: 2024, jobless: 5.1, newJobs: 1256 },
];

// 2024 年分行业城镇单位就业人员（万人，约数），国家统计局
export const JOBS_BY_SECTOR = [
  { sector: '制造业', value: 3600 },
  { sector: '建筑业', value: 2100 },
  { sector: '批发和零售业', value: 1500 },
  { sector: '教育', value: 1450 },
  { sector: '公共管理、社会保障', value: 1350 },
  { sector: '交通运输、仓储和邮政业', value: 1100 },
  { sector: '卫生和社会工作', value: 950 },
  { sector: '住宿和餐饮业', value: 750 },
  { sector: '信息传输、软件和信息技术服务业', value: 650 },
  { sector: '金融业', value: 620 },
];

// 居民消费价格指数 CPI 与工业生产者出厂价格指数 PPI，同比涨幅（%），国家统计局
export const PRICES = [
  { year: 2015, cpi: 1.4, ppi: -5.2 },
  { year: 2016, cpi: 2.0, ppi: -1.4 },
  { year: 2017, cpi: 1.6, ppi: 6.3 },
  { year: 2018, cpi: 2.1, ppi: 3.5 },
  { year: 2019, cpi: 2.9, ppi: -0.3 },
  { year: 2020, cpi: 2.5, ppi: -1.8 },
  { year: 2021, cpi: 0.9, ppi: 8.1 },
  { year: 2022, cpi: 2.0, ppi: 4.1 },
  { year: 2023, cpi: 0.2, ppi: -3.0 },
  { year: 2024, cpi: 0.2, ppi: -2.2 },
];

// 2024 年 CPI 八大类同比涨幅（%），国家统计局
export const CPI_GROUPS_2024 = [
  { group: '食品烟酒', change: -0.6 },
  { group: '衣着', change: 1.5 },
  { group: '居住', change: 0.1 },
  { group: '生活用品及服务', change: 0.7 },
  { group: '交通通信', change: -0.6 },
  { group: '教育文化娱乐', change: 1.2 },
  { group: '医疗保健', change: 1.3 },
  { group: '其他用品及服务', change: 3.6 },
];

// 货物进出口总额（亿元），海关总署
export const TRADE = [
  { year: 2015, total: 245933, export: 141357, import: 104576 },
  { year: 2016, total: 243347, export: 138455, import: 104892 },
  { year: 2017, total: 277921, export: 153321, import: 124600 },
  { year: 2018, total: 305050, export: 164177, import: 140874 },
  { year: 2019, total: 315505, export: 172343, import: 143162 },
  { year: 2020, total: 321557, export: 179326, import: 142231 },
  { year: 2021, total: 391009, export: 217348, import: 173661 },
  { year: 2022, total: 420678, export: 239654, import: 181024 },
  { year: 2023, total: 417568, export: 237726, import: 179842 },
  { year: 2024, total: 438468, export: 254545, import: 183923 },
];

// 2024 年主要贸易伙伴进出口额（亿元，约数），海关总署
export const TRADE_PARTNERS_2024 = [
  { partner: '东盟', value: 68286, share: 15.6 },
  { partner: '欧盟', value: 55671, share: 12.7 },
  { partner: '美国', value: 48580, share: 11.1 },
  { partner: '日本', value: 22447, share: 5.1 },
  { partner: '韩国', value: 21356, share: 4.9 },
  { partner: '中国香港', value: 20130, share: 4.6 },
  { partner: '中国台湾', value: 20000, share: 4.6 },
  { partner: '俄罗斯', value: 17348, share: 4.0 },
];

// 2024 年各省（自治区、直辖市）GDP（亿元）、增速（%）、人均 GDP（元，约数），国家统计局及各省统计公报
export const PROVINCES_2024 = [
  { name: '广东', gdp: 141633, growth: 3.5, perCapita: 112000 },
  { name: '江苏', gdp: 137008, growth: 5.8, perCapita: 161000 },
  { name: '山东', gdp: 98566, growth: 5.7, perCapita: 98000 },
  { name: '浙江', gdp: 90128, growth: 5.5, perCapita: 137000 },
  { name: '四川', gdp: 64696, growth: 5.7, perCapita: 77000 },
  { name: '河南', gdp: 63589, growth: 5.1, perCapita: 64000 },
  { name: '湖北', gdp: 60012, growth: 5.8, perCapita: 102000 },
  { name: '福建', gdp: 57761, growth: 5.5, perCapita: 139000 },
  { name: '上海', gdp: 53926, growth: 5.0, perCapita: 207000 },
  { name: '湖南', gdp: 53230, growth: 4.8, perCapita: 81000 },
  { name: '安徽', gdp: 50625, growth: 5.8, perCapita: 83000 },
  { name: '北京', gdp: 49843, growth: 5.2, perCapita: 221000 },
  { name: '陕西', gdp: 48565, growth: 5.3, perCapita: 123000 },
  { name: '河北', gdp: 47597, growth: 5.4, perCapita: 65000 },
  { name: '江西', gdp: 34203, growth: 5.1, perCapita: 76000 },
  { name: '辽宁', gdp: 32612, growth: 5.1, perCapita: 78000 },
  { name: '重庆', gdp: 32193, growth: 5.7, perCapita: 100000 },
  { name: '云南', gdp: 31486, growth: 3.8, perCapita: 67000 },
  { name: '广西', gdp: 28650, growth: 4.2, perCapita: 57000 },
  { name: '山西', gdp: 26946, growth: 2.0, perCapita: 78000 },
  { name: '内蒙古', gdp: 26314, growth: 5.8, perCapita: 109000 },
  { name: '贵州', gdp: 22679, growth: 5.3, perCapita: 59000 },
  { name: '新疆', gdp: 20526, growth: 6.1, perCapita: 79000 },
  { name: '天津', gdp: 18024, growth: 5.1, perCapita: 132000 },
  { name: '黑龙江', gdp: 16476, growth: 5.0, perCapita: 53000 },
  { name: '吉林', gdp: 14267, growth: 4.9, perCapita: 61000 },
  { name: '甘肃', gdp: 13075, growth: 5.8, perCapita: 53000 },
  { name: '海南', gdp: 7936, growth: 3.5, perCapita: 77000 },
  { name: '宁夏', gdp: 5503, growth: 5.4, perCapita: 75000 },
  { name: '青海', gdp: 3799, growth: 3.8, perCapita: 64000 },
  { name: '西藏', gdp: 2765, growth: 6.3, perCapita: 74000 },
];

// 2024 年关键指标速览（首页 KPI）
export const KEY_2024 = {
  gdpTrillion: 134.91,
  gdpGrowth: 5.0,
  gdpPerCapitaYuan: 95749,
  population: 14.08,
  urbanRate: 67.0,
  cpi: 0.2,
  jobless: 5.1,
  newJobs: 1256,
  tradeTrillion: 43.85,
  exportTrillion: 25.45,
  surplusTrillion: 7.06,
};

export const SOURCES = {
  nbs: '国家统计局《中国统计年鉴》及年度统计公报',
  gacc: '海关总署年度进出口统计',
  wb: '世界银行世界发展指标（WDI）',
  note: '人均 GDP（美元口径）2024 年约 13,445 美元，世界银行 WDI；各省人均 GDP 为约数，按各省统计公报换算。',
};
