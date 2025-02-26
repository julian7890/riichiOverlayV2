import {
  format,
  isAfter,
  isSameMonth,
  endOfMonth,
  isSameDay,
  setHours,
} from "date-fns";

const dates = [
  // "09/27/2024",
  // "09/28/2024",
  // "09/30/2024",
  // "10/04/2024",
  // "10/07/2024",
  // "10/11/2024",
  // "10/14/2024",
  // "10/18/2024",
  // "10/21/2024",
  // "10/25/2024",
  // "10/28/2024",
  // "11/01/2024",
  // "11/04/2024",
  // "11/08/2024",
  // "11/11/2024",
  // "11/15/2024",
  // "11/18/2024",
  // "11/22/2024",
  // "11/25/2024",
  // "11/29/2024",
  // "12/02/2024",
  // "12/06/2024",
  // "12/09/2024",
  // "12/16/2024",
  // "12/20/2024",
  // "12/23/2024",
  // "12/27/2024",
  // "12/30/2024",
  // "01/03/2025",
  // "01/06/2025",
  // "01/10/2025",
  // "01/13/2025",
  // "01/17/2025",
  // "01/20/2025",
  // "01/24/2025",
  // "01/27/2025",
  // "01/31/2025",
  // "02/03/2025",
  // "02/07/2025",
  // "02/10/2025",
  // "02/21/2025",
  "03/7/2025",
  "03/14/2025",
  "03/21/2025",
  "03/28/2025",
];

const years: string[] = [];

dates.map((date) => {
  if (!years.includes(format(date, "yyyy"))) {
    years.push(format(date, "yyyy"));
  }
});

const data: any = {};

const pushMonth = (year: string) => {
  const months: string[] = [];
  dates.map((date) => {
    if (
      !months.includes(format(date, "MMMM")) &&
      format(date, "yyyy") == year
    ) {
      months.push(format(date, "MMMM"));
    }
  });
  data[year] = months;
};

for (let year of years) {
  pushMonth(year);
}

const today = new Date();

export default function Schedule() {
  return (
    <div>
      <div className="text-xl font-bold">Schedule</div>
      <div>
        <div className="flex justify-center pl-2">
          <div className={`flex flex-col justify-around`}>
            {Object.keys(data).map((year) => {
              return (
                <div key={year}>
                  <div
                    className={`py-4 text-center md:text-left ${
                      year === format(today, "yyyy")
                        ? "text-blue-300"
                        : year < format(today, "yyyy")
                        ? "text-gray-400"
                        : ""
                    }`}
                  >
                    {year}
                  </div>
                  <div className="flex justify-center md:justify-normal flex-wrap gap-4">
                    {data[year].map((month: string) => {
                      return (
                        <div key={month} className="flex gap-8">
                          <div
                            className={`${
                              isSameMonth(new Date(`${year} ${month} 1`), today)
                                ? "text-blue-300"
                                : endOfMonth(new Date(`${year} ${month} 1`)) <
                                  today
                                ? "text-gray-400"
                                : ""
                            }`}
                          >
                            {month}
                          </div>
                          <div className="flex flex-col pt-8">
                            {dates.map((date) => {
                              if (format(date, "MMMM") === month)
                                return (
                                  <div
                                    key={date}
                                    className={`whitespace-nowrap ${
                                      isAfter(today, setHours(date, 22))
                                        ? "text-gray-400"
                                        : isSameDay(today, date)
                                        ? "text-blue-300"
                                        : ""
                                    }`}
                                  >
                                    {format(date, "M/d eee")}
                                  </div>
                                );
                            })}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
