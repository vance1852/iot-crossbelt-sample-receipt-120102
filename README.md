# 快速煤质取样的横断面覆盖与分样凭证

fixtures/program.txt 保存现场规程或设备约定。fixtures/records.json 保存与之对应的合成设备记录。

## 交换约定

x 从 0 到 100，profile 是三个等宽带区的湿料质量比。cross 是实际横扫，start/end 表示截面位置和 tick。carryUpper 是残留湿克数上界。net 是实际入盒克数，heat 为湿基值，water 是用于本份的湿基比例区间。

## 读取资料

fixtures/wire.json 含两次 TCP 连接的分片，十六进制内容拼接后为 UTF-8 的换行分隔 JSON。测试只用回环地址重新传送字节。channel 标明记录种类，session 是来源局部键，record 为原记录。分片边界没有消息含义。

使用 Node.js 24.22.2 和标准库。运行 node --test 核对输入及回环通信，运行 node input.mjs 查看输入摘要。读取入口也接受同结构资料目录。manifest.json 保存现场规程和记录原件的 SHA-256。
