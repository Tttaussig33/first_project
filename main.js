// Mounting point in HTML
// <div id="mount"></div>

d3.csv("alphabet.csv", d3.autoType).then(data => {
    const width = 600;
    const height = 300;
    const margin = { top: 20, right: 30, bottom: 30, left: 40 };

    // Scales
    const x = d3.scaleBand()
        .domain(data.map(d => d.letter))  // Use letter from CSV
        .range([margin.left, width - margin.right])
        .padding(0.1);

    const y = d3.scaleLinear()
        .domain([0, d3.max(data, d => d.frequency)]).nice()
        .range([height - margin.bottom, margin.top]);

    // Axes
    const xAxis = g => g
        .attr("transform", `translate(0,${height - margin.bottom})`)
        .call(d3.axisBottom(x));

    const yAxis = g => g
        .attr("transform", `translate(${margin.left},0)`)
        .call(d3.axisLeft(y).ticks(null, "%"));

    const yTitle = g => g.append("text")
        .attr("x", margin.left)
        .attr("y", margin.top - 8)
        .attr("fill", "black")
        .attr("text-anchor", "start")
        .text("Frequency");

    // SVG
    const svg = d3.create("svg")
        .attr("viewBox", [0, 0, width, height]);

    // Bars
    svg.append("g")
        .attr("fill", "steelblue")
        .selectAll("rect")
        .data(data)
        .join("rect")
        .attr("x", d => x(d.letter))
        .attr("y", d => y(d.frequency))
        .attr("height", d => y(0) - y(d.frequency))
        .attr("width", x.bandwidth());

    // Axes + Title
    svg.append("g").call(xAxis);
    svg.append("g").call(yAxis);
    svg.append("g").call(yTitle);

    // ✅ MOUNT to container
    document.getElementById("chart").appendChild(svg.node());
});
