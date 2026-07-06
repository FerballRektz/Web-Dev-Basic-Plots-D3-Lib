import * as d3 from "https://cdn.jsdelivr.net/npm/d3@7/+esm";

let count = 0;
const width = 500, height = 300;
const margin = {top: 20, right: 20, bottom: 30, left: 40};  
const svg = d3.select("#container").append("svg")
    .attr("width", width)
    .attr("height", height);

const x = d3.scaleBand().range([margin.left, width - margin.right]).padding(0.1);
const y = d3.scaleLinear().range([height - margin.bottom, margin.top]);

// Hardcoded arrays prevent CORS errors when opening locally
const dataA = [{name: "Apples", val: 20}, {name: "Bananas", val: 80}, {name: "Cherries", val: 40}];
const dataB = [{name: "Apples", val: 90}, {name: "Bananas", val: 30}, {name: "Cherries", val: 70}];
let currentData = dataA;

const xAxis = svg.append("g").attr("transform", `translate(0,${height - margin.bottom})`);
const yAxis = svg.append("g").attr("transform", `translate(${margin.left},0)`);

function render(data) {
    // 1. Update domains
    x.domain(data.map(d => d.name));
    y.domain([0, 100]); // Fixed Y axis for visual consistency

    xAxis.transition().duration(750).call(d3.axisBottom(x));
    yAxis.transition().duration(750).call(d3.axisLeft(y));

    // 2. Bind data
    const bars = svg.selectAll(".bar").data(data, d => d.name);

    // 3. Enter (Initial draw), Merge, and Transition (The Magic)
    bars.enter().append("rect")
        .attr("class", "bar")
        .attr("x", d => x(d.name))
        .attr("width", x.bandwidth())
        .attr("y", y(0)) // Start at bottom
        .attr("height", 0) // Start with 0 height
        .merge(bars)
        .transition().duration(750) // The Transition Engine
        .attr("y", d => y(d.val))
        .attr("fill", d => 
            d.name === "Apples" ? 
            "red" : d.name === "Bananas" ? 
            "yellow" : "purple")
        .attr("height", d => y(0) - y(d.val));
// --- 2. HANDLE THE TEXT LABELS ---
    const labels = svg.selectAll(".label").data(data, d => d.name);

    labels.enter().append("text")
        .attr("class", "label")
        .attr("x", d => x(d.name) + x.bandwidth() / 2) // Center horizontally
        .attr("y", y(0))
        .attr("text-anchor", "middle")
        .text(d => d.val)
        .merge(labels)
        .transition().duration(750)
        .attr("y", d => y(d.val) + 20) // Position 20px INSIDE the top of the bar
        // Tween function creates a counter effect for the numbers
        .tween("text", function(d) {
            const currentVal = parseInt(this.textContent) || 0;
            const i = d3.interpolateRound(currentVal, d.val);
            return function(t) { this.textContent = i(t); };
        });

}

function update() {
    currentData = currentData === dataA ? dataB : dataA;
    render(currentData);
}

d3.select("#button-style").on("click", update);
render(currentData); // Draw initial chart