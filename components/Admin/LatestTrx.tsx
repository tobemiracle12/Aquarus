"use client";
import Link from "next/link";

const LatestTrx: React.FC = () => {
  return (
    <>
      <div className="w-full stat_card">
        <div className="text-[var(--primary-text)] text-[18px]">
          Latest Transactions
        </div>
        <div className="overflow-auto">
          <table className="w-full">
            <thead>
              <tr>
                <th>User</th>
                <th>Amount</th>
                <th>Time</th>
              </tr>
            </thead>
            <tbody className="text-sm">
              <tr className="border-b border-[var(--border)]">
                <td>
                  <Link href={`/`}>Kenny_50</Link>
                </td>
                <td>Deposit</td>
                <td>
                  <div>11:45pm</div>
                  <div>11/02/2025</div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
};

export default LatestTrx;
