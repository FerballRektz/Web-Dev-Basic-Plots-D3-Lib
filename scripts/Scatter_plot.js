import * as d3 from "https://cdn.jsdelivr.net/npm/d3@7/+esm";


const width = 500, height = 300;
const margin = {top: 20, right: 20, bottom: 30, left: 40};

const svg = d3.select("#container").append("svg")
    .attr("width", width)
    .attr("height", height);

const x = d3.scaleLinear().range([margin.left, width - margin.right]);
const y = d3.scaleLinear().range([height - margin.bottom, margin.top]);

// Using an 'id' so D3 tracks the specific dot as it moves
const dataA = [{id: 1, x: 10, y: 20}, {id: 2, x: 40, y: 90}, {id: 3, x: 80, y: 50}];
const dataB = [{id: 1, x: 90, y: 10}, {id: 2, x: 20, y: 30}, {id: 3, x: 50, y: 80}];
let currentData = dataA;

const xAxis = svg.append("g").attr("transform", `translate(0,${height - margin.bottom})`);
const yAxis = svg.append("g").attr("transform", `translate(${margin.left},0)`);

function render(data) {
    x.domain([0, 100]);
    y.domain([0, 100]);

    xAxis.transition().duration(750).call(d3.axisBottom(x));
    yAxis.transition().duration(750).call(d3.axisLeft(y));

    const circles = svg.selectAll(".dot").data(data, d => d.id);

    circles.enter().append("circle")
        .attr("class", "dot")
        .attr("r", 10)
        .attr("cx", d => x(d.x))
        .attr("cy", d => y(d.y))
        .merge(circles)
        .transition().duration(750) // The Transition Engine
        .attr("cx", d => x(d.x))
        .attr("cy", d => y(d.y))
        .attr("fill", d =>
            d.id === 1 ?
            "red" : d.id === 2 ? 
            "green" : "blue");

}

function update() {
    currentData = currentData === dataA ? dataB : dataA;
    render(currentData);
}


d3.select("#button-style").on("click", update);
render(currentData);