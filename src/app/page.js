// import DashBoard from "@/components/dashboard/dashboard";
import DashBoard from "@/components/test/testComponent";
import MyTableauDashboard from "@/components/tableauDashboard/tableauDashboard";

export default function HomePage() {
  return (
    <>
      <DashBoard />
      {/* <MyTableauDashboard /> */}
    </>
  );
}

// import TableauDashboard from "@/components/tableauDashboard/tableauDashboard";

// export default function Page() {
//   const dashboardUrl =
//     // "https://public.tableau.com/views/datacosalesdashboard/Dashboard1?:language=en-GB&:sid=&:redirect=auth&:display_count=n&:origin=viz_share_link";
//     "https://public.tableau.com/views/datacosalesdashboard/CategoryYearlySalesDiff?:language=en-GB&:sid=&:redirect=auth&:display_count=n&:origin=viz_share_link";

//   return (
//     <div style={{ padding: "20px" }}>
//       <h1 className="text-xl font-bold mb-4">Sales Dashboard</h1>
//       <TableauDashboard url={dashboardUrl} />
//     </div>
//   );
// }
