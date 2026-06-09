import Sidebar from './components/Sidebar';

const stats = [
  { label: 'Doanh thu', value: '₫124.500.000', change: '+18%' },
  { label: 'Đơn hàng', value: '345', change: '+12%' },
  { label: 'Khách hàng', value: '1.280', change: '+9%' },
  { label: 'Sản phẩm', value: '62', change: '-2%' }
];

const topUsers = [
  { name: 'Trần An', role: 'Quản trị viên', status: 'Hoạt động' },
  { name: 'Lê Mai', role: 'Bán hàng', status: 'Đang xử lý' },
  { name: 'Nguyễn Bình', role: 'Kế toán', status: 'Ngưng' }
];

function App() {
  return (
    <div className="app-shell">
      <Sidebar />
      <main className="content">
        <header className="topbar">
          <div>
            <h1>Trang quản trị</h1>
            <p>Trang tổng quan chính của hệ thống</p>
          </div>
          <div className="profile-card">
            <div className="avatar">TA</div>
            <div>
              <strong>Trần An</strong>
              <p>Admin</p>
            </div>
          </div>
        </header>

        <section className="stats-grid">
          {stats.map((item) => (
            <article key={item.label} className="stat-card">
              <span>{item.label}</span>
              <strong>{item.value}</strong>
              <small>{item.change}</small>
            </article>
          ))}
        </section>

        <section className="panel-row">
          <div className="panel-card">
            <div className="panel-header">
              <h2>Đơn hàng gần nhất</h2>
              <button type="button">Xem tất cả</button>
            </div>
            <table>
              <thead>
                <tr>
                  <th>Khách hàng</th>
                  <th>Trạng thái</th>
                  <th>Giá trị</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Nguyễn Văn A</td>
                  <td className="badge badge-success">Hoàn thành</td>
                  <td>₫4.800.000</td>
                </tr>
                <tr>
                  <td>Phạm Thị B</td>
                  <td className="badge badge-warning">Chờ xử lý</td>
                  <td>₫1.750.000</td>
                </tr>
                <tr>
                  <td>Hoàng C</td>
                  <td className="badge badge-danger">Hủy</td>
                  <td>₫0</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="panel-card small-card">
            <div className="panel-header">
              <h2>Nhóm quản lý</h2>
            </div>
            <ul className="user-list">
              {topUsers.map((user) => (
                <li key={user.name}>
                  <strong>{user.name}</strong>
                  <span>{user.role}</span>
                  <span className={`badge ${user.status === 'Hoạt động' ? 'badge-success' : user.status === 'Đang xử lý' ? 'badge-warning' : 'badge-danger'}`}>
                    {user.status}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;
