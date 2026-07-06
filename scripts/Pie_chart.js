import * as d3 from "https://cdn.jsdelivr.net/npm/d3@7/+esm";

const width = 700;
const height = Math.min(500, width / 2);
const outerRadius = height / 2 - 10;
const innerRadius = outerRadius * 0.75;
const tau = 2 * Math.PI;

// Replaced Observable's proprietary scheme with a standard D3 scheme
const color = d3.scaleOrdinal(d3.schemeCategory10); 

// 3. Switched to csvParse to prevent tab-to-space formatting crashes
const data = d3.csvParse(`apples,oranges
53245,200
28479,200
19697,200
24037,200
40245,200`, d3.autoType);

const svg = d3.create("svg")
    .attr("viewBox", [-width/2, -height/2, width, height]);

const arc = d3.arc()
    .innerRadius(innerRadius)
    .outerRadius(outerRadius);

const pie = d3.pie().sort(null).value((d) => d["apples"]);

// 4. Evaluated pie(data) explicitly
const path = svg.selectAll("path")
    .data(pie(data)) 
    .join("path")
    .attr("fill", (d, i) => color(i))
    .attr("d", arc)
    .each(function(d) { this._current = d; }); 

function change(value) {
    pie.value((d) => d[value]); 
    path.data(pie(data)); // Re-evaluate new angles
    path.transition().duration(750).attrTween("d", arctween); 
}

function arctween(a) {
    const i = d3.interpolate(this._current, a);
    this._current = i(0);
    return (t) => arc(i(t));
}

// 5. Expose change function to the global window so HTML inputs can access it
window.change = change;

// 6. Append the SVG to standard DOM instead of Observable's "container"
document.getElementById("container").append(svg.node());