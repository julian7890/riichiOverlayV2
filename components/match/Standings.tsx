import classes from "./Standings.module.css";

export default function Standings(props: Object) {
  return (
    <div className="px-6">
      <div className="text-2xl font-bold text-center p-4 mb-4">Standings</div>
      <table
        className={`${classes.standings} border border-white  table-auto text-nowrap text-center`}
      >
        <thead className="bg-slate-600">
          <tr className="">
            <th>Rank</th>
            <th>Team</th>
            <th>Score</th>
            <th>Margin</th>
          </tr>
        </thead>
        <tbody className="bg-slate-100 text-black">
          <tr>
            <td>1st</td>
            <td>Destroyers</td>
            <td>100</td>
            <td>+100</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}
