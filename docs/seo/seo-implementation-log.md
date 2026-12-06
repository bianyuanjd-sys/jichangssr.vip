# jichangssr.vip SEO 内容重构实施日志

## 2026-12-06｜已确认 12 家收录机场与推广链接全站同步

### 1. 收录名单（已清除所有其他旧品牌）
全站集中配置于 `src/config/affiliates.ts` 与 `src/data/archiveData.ts`：
1. 边缘节点 (`/airports/bianyuan-jiedian/`)
2. 速界 (`/airports/sujie/`)
3. 快狸 (`/airports/kuaili/`)
4. 可信云 (`/airports/kexinyun/`)
5. 光年梯 (`/airports/guangnianti/`)
6. 极连云 (`/airports/jilianyun/`)
7. 云界线 (`/airports/yunjiexian/`)
8. 大佬云 (`/airports/dalaoyun/`)
9. 环球梯 (`/airports/huanqiuti/`)
10. 闪电鼠 (`/airports/shandianshu/`)
11. 榴莲云 (`/airports/liulianyun/`)
12. 神行加速 (`/airports/shenxing-jiasu/`)

### 2. 数据合规与透明说明
- 所有 12 家品牌均已接入官方合作注册入口并标注 `rel="noopener noreferrer nofollow sponsored"`。
- 尚未核实的套餐报价、节点地区与晚高峰测速数据统一标注为「以官网为准 / 待实测」，绝不虚构。
