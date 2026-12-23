import React from "react";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";

import { stats } from "../data";

export default function SummaryCards() {
  return (
    <section className="metrics">
      {stats.map((stat) => {
        const Icon = stat.icon;
        const falling = stat.change.startsWith("-");

        return (
          <article key={stat.title} className={"card-" + stat.color}>
            <div className="row">
              <span className="tile">
                <Icon />
              </span>
              {stat.title}
            </div>
            <b>{stat.value}</b>
            <em className={falling ? "orange" : ""} aria-label={stat.change}>
              {falling ? <ArrowDownRight size={15} /> : <ArrowUpRight size={15} />}
              {stat.change.replace("-", "")}
            </em>
            <img className="spark" src={"./" + stat.image} alt="Illustrative trend" />
          </article>
        );
      })}
    </section>
  );
}
