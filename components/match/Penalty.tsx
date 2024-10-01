export default function Penalty({
  formData,
  chomboHandler,
  lateHandler,
  penaltyHandler,
  table,
}: any) {
  return (
    <div className="absolute flex flex-col items-center left-0 top-0 w-screen h-full z-30">
      <div
        className="absolute -z-10 w-full h-full bg-black/50"
        onClick={penaltyHandler}
      ></div>
      <div className="flex flex-col justify-center items-center py-8">
        <div className="relative grid grid-cols-4 gap-4 justify-items-center bg-black/90 p-8">
          <div className="absolute top-3 right-5 cursor-pointer" onClick={penaltyHandler}>
            X
          </div>
          <div className="col-span-4 text-2xl">Chombo / Late Penalty</div>
          <div className="col-span-4 text-lg">
            -20 points will be applied for each penalty.
          </div>
          <div className="col-span-4 text-lg">
            <div className="grid grid-cols-2 divide-x divide-y border [&>*]:p-2">
              <div className="row-span-1">Chombo Penalty</div>
              <div>1 penalty for each Chombo.</div>
              <div className="row-span-3">Late Penalty</div>
              <div>0-20 mins late: no penalty.</div>
              <div>20-40 mins late: 1 penalty.</div>
              <div>40+: sub gets entered and 2 penalties.</div>
            </div>
          </div>
          <div></div>
          <div className="col-start-3">Chombo</div>
          <div className="col-start-4">Late</div>
          <div className="col-start-1">
            {table == 1 ? formData.teamE : formData.t2Data.teamE}
          </div>
          <div>{table == 1 ? formData.playerE : formData.t2Data.playerE}</div>
          <input
            className="text-black text-center w-14"
            name="chomboE"
            type="number"
            min={0}
            value={table == 1 ? formData.chombo[0] : formData.t2Data.chombo[0]}
            onChange={chomboHandler}
          />
          <input
            className="text-black text-center w-14"
            name="lateE"
            type="number"
            min={0}
            value={table == 1 ? formData.late[0] : formData.t2Data.late[0]}
            onChange={lateHandler}
          />
          <div className="col-start-1">
            {table == 1 ? formData.teamS : formData.t2Data.teamS}
          </div>
          <div>{table == 1 ? formData.playerS : formData.t2Data.playerS}</div>
          <input
            className="text-black text-center w-14"
            name="chomboS"
            type="number"
            min={0}
            value={table == 1 ? formData.chombo[1] : formData.t2Data.chombo[1]}
            onChange={chomboHandler}
          />
          <input
            className="text-black text-center w-14"
            name="lateS"
            type="number"
            min={0}
            value={table == 1 ? formData.late[1] : formData.t2Data.late[1]}
            onChange={lateHandler}
          />
          <div className="col-start-1">
            {table == 1 ? formData.teamW : formData.t2Data.teamW}
          </div>
          <div>{table == 1 ? formData.playerW : formData.t2Data.playerW}</div>
          <input
            className="text-black text-center w-14"
            name="chomboW"
            type="number"
            min={0}
            value={table == 1 ? formData.chombo[2] : formData.t2Data.chombo[2]}
            onChange={chomboHandler}
          />
          <input
            className="text-black text-center w-14"
            name="lateW"
            type="number"
            min={0}
            value={table == 1 ? formData.late[2] : formData.t2Data.late[2]}
            onChange={lateHandler}
          />
          <div className="col-start-1">
            {table == 1 ? formData.teamN : formData.t2Data.teamN}
          </div>
          <div>{table == 1 ? formData.playerN : formData.t2Data.playerN}</div>
          <input
            className="text-black text-center w-14"
            name="chomboN"
            type="number"
            min={0}
            value={table == 1 ? formData.chombo[3] : formData.t2Data.chombo[3]}
            onChange={chomboHandler}
          />
          <input
            className="text-black text-center w-14"
            name="lateN"
            type="number"
            min={0}
            value={table == 1 ? formData.late[3] : formData.t2Data.late[3]}
            onChange={lateHandler}
          />
        </div>
      </div>
    </div>
  );
}
