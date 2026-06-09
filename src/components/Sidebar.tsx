import type { FC } from 'react';

const items = [
  { label: 'Tổng quan', icon: '🏠' },
  { label: 'Người dùng', icon: '👥' },
  { label: 'Đơn hàng', icon: '🧾' },
  { label: 'Sản phẩm', icon: '📦' },
  { label: 'Thống kê', icon: '📊' },
  { label: 'Cài đặt', icon: '⚙️' }
];

const Sidebar: FC = () => {
  return (
    <aside className="sidebar">
      <div className="brand">Admin Panel</div>
      <nav>
        {items.map((item) => (
          <button type="button" key={item.label} className="nav-item">
            <span>{item.icon}</span>
            <span>{item.label}</span>
          </button>
        ))}
      </nav>
    </aside>
  );
};

export default Sidebar;
