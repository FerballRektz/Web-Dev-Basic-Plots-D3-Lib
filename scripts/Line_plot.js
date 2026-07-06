import * as d3 from "https://cdn.jsdelivr.net/npm/d3@7/+esm";


const width = 500, height = 300;
const margin = {top: 20, right: 20, bottom: 30, left: 40};

const svg = d3.select("#container").append("svg")
    .attr("width", width)
    .attr("height", height);

const x = d3.scaleLinear().range([margin.left, width - margin.right]);
const y = d3.scaleLinear().range([height - margin.bottom, margin.top]);

// Datasets must have the same number of points for a smooth 'd' string transition
const dataA = [{month: 1, val: 10}, {month: 2, val: 40}, {month: 3, val: 30}, {month: 4, val: 90}, {month: 5, val: 50}];
const dataB = [{month: 1, val: 80}, {month: 2, val: 20}, {month: 3, val: 60}, {month: 4, val: 40}, {month: 5, val: 10}];
let currentData = dataA;

const xAxis = svg.append("g").attr("transform", `translate(0,${height - margin.bottom})`);
const yAxis = svg.append("g").attr("transform", `translate(${margin.left},0)`);

// The D3 Line Generator translates our data objects into SVG path commands
const lineGenerator = d3.line()
    .x(d => x(d.month))
    .y(d => y(d.val))
    .curve(d3.curveMonotoneX); // Adds smooth curves instead of sharp angles

// Append the single path element once
const path = svg.append("path").attr("class", "line")
    .attr("fill", "none")           // 1. Removes the solid black area
    .attr("stroke", "steelblue")    // 2. Gives the actual line a color
    .attr("stroke-width", 5);       // (Optional) Makes the line thicker;

function render(data) {
    x.domain(d3.extent(data, d => d.month));
    y.domain([0, 100]);

    xAxis.transition().duration(750).call(d3.axisBottom(x).ticks(5));
    yAxis.transition().duration(750).call(d3.axisLeft(y));

    // Transition the 'd' attribute of the existing path
    path.datum(data)
        .transition().duration(750)
        .attr("d", lineGenerator);
}

function update() {
    currentData = currentData === dataA ? dataB : dataA;
    render(currentData);
}

d3.select("#button-style").on("click", update);
render(currentData);