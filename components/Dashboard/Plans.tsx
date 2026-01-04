"use client";
import { formatMoney } from "@/lib/helpers";
import { Plan } from "@/src/interface/team/interface";
import PlanStore from "@/src/zustand/team/Plan";
import TransactionStore from "@/src/zustand/team/Transaction";

interface PlanTemp {
  title: string;
  state: boolean;
}

const Plans: React.FC = () => {
  const { planResults, toggleActive } = PlanStore();
  const { setForm } = TransactionStore();
  function makeArr(value: string): PlanTemp[] {
    const arr: PlanTemp[] = [];
    const arr1 = value.split(",").map((item) => item.trim());
    const arr2 = planResults[planResults.length - 1].planTags
      .split(",")
      .map((item) => item.trim());

    for (let i = 0; i < arr2.length; i++) {
      if (arr2.includes(arr1[i])) {
        arr.push({
          title: arr1[i],
          state: true,
        });
      } else {
        arr.push({
          title: arr2[i],
          state: false,
        });
      }
    }

    return arr;
  }

  function removeZeroes(value: string): string {
    return value.endsWith(".00") ? value.slice(0, -3) : value;
  }

  const selectPlan = (plan: Plan, index: number) => {
    setForm("planId", plan.id);
    setForm("planName", plan.planName);
    setForm("planDuration", plan.planDuration);
    setForm("planCycle", plan.planCycle);
    setForm("percent", plan.planPercentage);
    toggleActive(index);
  };

  return (
    <>
      <div className="grid-3 grid-lay w-full">
        {planResults.map((item, index) => (
          <div
            key={index}
            className={`f_plan bg-[var(--primary)] px-3 py-5 rounded-[10px] plans ${
              item.isActive ? `active border border-custom` : ``
            } `}
          >
            <div className="flex text-3xl mb-5">
              {formatMoney(item.planPercentage, "")}{" "}
              <span className="text-sm mt-3 mr-3">% Daily</span>
            </div>
            <div className="mb-5">{item.planDescription}</div>
            <div className="flex flex-wrap items-end justify-between border-b border-slate-500">
              <div className="flex text-[30px] mb-5 items-center">
                {removeZeroes(formatMoney(Number(item.planMinimum)))}
                <span className="text-sm mt-[10px] mr-3">.00 Min </span>
              </div>
              <div className="flex text-[30px] mb-5">
                {String(item.planMaximum) !== "0" ? (
                  removeZeroes(formatMoney(Number(item.planMaximum)))
                ) : (
                  <div className="flex text-[20px] mb-3">UNLIMITED</div>
                )}
              </div>
            </div>

            <div className="flex flex-wrap mb-5 justify-center py-5 border-b border-slate-500">
              <div
                className="f_btn custom cursor-pointer"
                onClick={() => selectPlan(item, index)}
              >
                Select Plan
              </div>
            </div>

            <div className="text-2xl mb-2">Plan Bonus</div>
            {makeArr(item.planTags).map((it, int) => (
              <div key={int} className="flex items-center mb-3">
                {it.title}{" "}
                {it.state && (
                  <i className="bi bi-check-lg ml-3 text-green-500 text-2xl"></i>
                )}
              </div>
            ))}
          </div>
        ))}
      </div>
    </>
  );
};

export default Plans;
