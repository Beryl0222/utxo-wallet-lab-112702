# 数据契约

Bitcoin regtest演练采用segwit v0 P2WSH多签，币值为satoshi，签名使用SIGHASH_ALL。fixtures/psbt.json提供真实可解析PSBT、演练签署资料和输出脚本；同名逻辑coin映射到实际txid/vout。付款使用可替代sequence，费用替换不能缩减收款金额或改收款脚本，只有change脚本属于金库。授权feeCap为整个冲突交易族允许的最大实际费用，子交易加速费用同样占此预算。确认数与成熟限制来自观测，不联网获取。链数据是合成的，不表示可在真实网络广播。

session.json 的 entities 为初始登记资料，events 为按 sequence 送达的事实或用户请求。observedAt 是导入观察时间；业务生效时点取载荷中的 date、at、effective、block 等字段，不因数组位置改变这些时点。type 标识记录类别，payload 保留原始业务字段；请求不是已经发生的结果。例中回报用可读 instruction、request、trade、group 等关联键；实际执行可为请求生成稳定身份并在查询中返回映射。

金额和数量采用十进制整数字符串；业务协议明确的小数率、价格和风险值使用十进制字符串，不使用二进制浮点隐式改写输入。Bps为万分比，时间为UTC；未提供业务日期的报价在观察日生效。status中的pending或未知不等于失败，显式的done/paid/settled/accepted依其事件种类解释。

事件种类与载荷字段：
- fee_quote：satPerVbyte。
- prepare：payment。
- approve：feeCap, payment, signer。
- broadcast_observation：payment, status, version。
- replace_request：fee, payment。
- chain_spend：height, payment, version。
- block_disconnect：height。

这些输入可复制并修改为新的独立会话；它们没有预存成交分配、决策结果或业务账目。

alternative.json 是独立会话，改变了一项实际输入事实；不要把两个会话合并成同一业务事件流。
