export default function Accounts({ data }) {
  return (
    <table className="accounts">
      <caption className="sr-only">知识付费账号数据</caption>
      <thead><tr><th>账号</th><th>方向</th><th>粉丝峰值</th><th>单月私域引流峰值</th></tr></thead>
      <tbody>
        {data.map(({name, topic, fans, leads}) => (
          <tr key={name}>
            <th scope="row">{name}</th><td>{topic}</td><td>{fans}</td>
            <td>{leads || <span aria-label="未提供">—</span>}</td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}
