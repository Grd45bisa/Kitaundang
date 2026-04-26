import type { Metadata } from "next";
import AdminShell from "@/components/admin/AdminShell";
import {
  activityFeed,
  adminSummary,
  orderPipeline,
  quickActions,
  recentOrders,
  templateHealth,
} from "@/lib/admin/mockData";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Admin Dashboard",
  description: "Dashboard internal Kitaundang untuk mengelola template dan pesanan.",
  robots: { index: false, follow: false },
};

export default function AdminDashboardPage() {
  return (
    <AdminShell
      title="Dashboard operasional Kitaundang"
      description="Ringkasan kerja admin untuk mengelola template, pesanan masuk, kategori acara, dan undangan customer."
    >
      <section className={styles.summaryGrid}>
        {adminSummary.map((item) => (
          <article key={item.label} className={styles.statCard}>
            <span>{item.label}</span>
            <strong>{item.value}</strong>
            <p>{item.note}</p>
          </article>
        ))}
      </section>

      <section className={styles.twoCol}>
        <article className={styles.panel}>
          <div className={styles.panelHead}>
            <div>
              <span className={styles.panelEyebrow}>Quick actions</span>
              <h3>Yang paling sering dikerjakan admin</h3>
            </div>
          </div>
          <div className={styles.actionGrid}>
            {quickActions.map((action) => (
              <div key={action.title} className={styles.actionCard}>
                <h4>{action.title}</h4>
                <p>{action.description}</p>
              </div>
            ))}
          </div>
        </article>

        <article className={styles.panel}>
          <div className={styles.panelHead}>
            <div>
              <span className={styles.panelEyebrow}>Pipeline</span>
              <h3>Status order yang perlu dipantau</h3>
            </div>
          </div>
          <div className={styles.pipeline}>
            {orderPipeline.map((item) => (
              <div key={item.label} className={styles.pipelineRow}>
                <div className={styles.pipelineMeta}>
                  <span className={`${styles.dot} ${styles[item.tone]}`} />
                  <span>{item.label}</span>
                </div>
                <strong>{item.count}</strong>
              </div>
            ))}
          </div>
        </article>
      </section>

      <section className={styles.twoColWide}>
        <article className={styles.panel}>
          <div className={styles.panelHead}>
            <div>
              <span className={styles.panelEyebrow}>Order terbaru</span>
              <h3>Pesanan yang sedang aktif minggu ini</h3>
            </div>
          </div>

          <div className={styles.tableWrap}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>Kode</th>
                  <th>Customer</th>
                  <th>Acara</th>
                  <th>Template</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {recentOrders.map((order) => (
                  <tr key={order.code}>
                    <td>{order.code}</td>
                    <td>{order.customer}</td>
                    <td>{order.type}</td>
                    <td>{order.template}</td>
                    <td>{order.status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </article>

        <div className={styles.stack}>
          <article className={styles.panel}>
            <div className={styles.panelHead}>
              <div>
                <span className={styles.panelEyebrow}>Katalog</span>
                <h3>Kesehatan template per kategori</h3>
              </div>
            </div>
            <div className={styles.categoryList}>
              {templateHealth.map((item) => (
                <div key={item.category} className={styles.categoryRow}>
                  <div>
                    <strong>{item.category}</strong>
                    <p>{item.note}</p>
                  </div>
                  <span>{item.total} template</span>
                </div>
              ))}
            </div>
          </article>

          <article className={styles.panel}>
            <div className={styles.panelHead}>
              <div>
                <span className={styles.panelEyebrow}>Aktivitas terbaru</span>
                <h3>Update internal tim admin</h3>
              </div>
            </div>
            <ul className={styles.activityList}>
              {activityFeed.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
        </div>
      </section>
    </AdminShell>
  );
}
