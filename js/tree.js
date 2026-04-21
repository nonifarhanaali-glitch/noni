const data = [
  {
    id: "1",
    nama: "Mbah",
    ayah_id: null,
    pasangan_id: null,
    no_wa: "628111111111",
    foto_url: "https://via.placeholder.com/50",
    status: "Leluhur"
  },
  {
    id: "2",
    nama: "Bapak",
    ayah_id: "1",
    pasangan_id: "3",
    no_wa: "628222222222",
    foto_url: "https://via.placeholder.com/50",
    status: "Anak"
  },
  {
    id: "3",
    nama: "Ibu",
    ayah_id: null,
    pasangan_id: "2",
    no_wa: "628333333333",
    foto_url: "https://via.placeholder.com/50",
    status: "Menantu"
  },
  {
    id: "4",
    nama: "Saya",
    ayah_id: "2",
    pasangan_id: "5",
    no_wa: "628123456789",
    foto_url: "https://via.placeholder.com/50",
    status: "Anak"
  }
];
// tree.js - Script untuk menampilkan pohon silsilah keluarga menggunakan D3.js

// Cek autentikasi
firebase.auth().onAuthStateChanged(async (user) => {
    if (!user) {
        window.location.href = 'login.html';
        return;
    }

    // Show admin link jika admin
    const role = await getUserRole(user.uid);
    if (role === 'admin') {
        const adminLink = document.getElementById('adminLink');
        if (adminLink) adminLink.style.display = 'inline';
    }

    // Load dan render tree
    loadFamilyTree();
});

// Fungsi untuk load data keluarga dan build tree
async function loadFamilyTree() {
    try {
        const snapshot = await firebase.firestore().collection('keluarga').get();
        const members = [];
        snapshot.forEach(doc => {
            members.push({ id: doc.id, ...doc.data() });
        });

        // Build tree structure
        const treeData = buildTreeStructure(members);

        // Render tree
        renderTree(treeData);
    } catch (error) {
        console.error('Error loading family tree:', error);
        showMessage('Error memuat pohon silsilah: ' + error.message);
    }
}

// Fungsi untuk build struktur tree
function buildTreeStructure(members) {
    // Cari root (generasi 1 tanpa ayah/ibu)
    const roots = members.filter(m => m.generasi_level === 1 && (!m.ayah_id && !m.ibu_id));

    if (roots.length === 0) {
        // Jika tidak ada root, buat virtual root
        return {
            name: "Keluarga",
            children: buildChildren(members, null, null)
        };
    }

    // Untuk multiple roots, buat virtual root
    if (roots.length > 1) {
        return {
            name: "Keluarga",
            children: roots.map(root => buildMemberNode(root, members))
        };
    }

    // Single root
    return buildMemberNode(roots[0], members);
}

// Fungsi rekursif untuk build node member
function buildMemberNode(member, allMembers) {
    const node = {
        name: member.nama,
        id: member.keluarga_id,
        gender: member.gender,
        status: member.status_keluarga,
        foto: member.foto_url,
        pasangan: null,
        children: []
    };

    // Cari pasangan
    if (member.pasangan_id) {
        const spouse = allMembers.find(m => m.keluarga_id === member.pasangan_id);
        if (spouse) {
            node.pasangan = {
                name: spouse.nama,
                id: spouse.keluarga_id,
                gender: spouse.gender
            };
        }
    }

    // Cari anak-anak
    const children = allMembers.filter(m =>
        m.ayah_id === member.keluarga_id || m.ibu_id === member.keluarga_id
    );

    node.children = children.map(child => buildMemberNode(child, allMembers));

    return node;
}

// Fungsi untuk build children (fallback)
function buildChildren(allMembers, ayahId, ibuId) {
    return allMembers
        .filter(m => m.ayah_id === ayahId || m.ibu_id === ibuId)
        .map(child => buildMemberNode(child, allMembers));
}

// Fungsi untuk render tree menggunakan D3.js
function renderTree(treeData) {
    const margin = { top: 20, right: 120, bottom: 20, left: 120 };
    const width = 1200 - margin.right - margin.left;
    const height = 600 - margin.top - margin.bottom;

    // Clear previous tree
    d3.select("#familyTree").selectAll("*").remove();

    const svg = d3.select("#familyTree")
        .append("svg")
        .attr("width", width + margin.right + margin.left)
        .attr("height", height + margin.top + margin.bottom)
        .append("g")
        .attr("transform", `translate(${margin.left},${margin.top})`);

    const treeLayout = d3.tree().size([height, width]);

    const root = d3.hierarchy(treeData);
    treeLayout(root);

    // Links
    svg.selectAll(".link")
        .data(root.links())
        .enter()
        .append("path")
        .attr("class", "link")
        .attr("d", d3.linkHorizontal()
            .x(d => d.y)
            .y(d => d.x)
        );

    // Nodes
    const node = svg.selectAll(".node")
        .data(root.descendants())
        .enter()
        .append("g")
        .attr("class", "node")
        .attr("transform", d => `translate(${d.y},${d.x})`);

    // Circles for nodes
    node.append("circle")
        .attr("r", 10)
        .style("fill", d => d.data.gender === 'M' ? '#4A90E2' : '#E94B3C')
        .style("stroke", d => d.data.status === 'meninggal' ? '#666' : '#333');

    // Labels
    node.append("text")
        .attr("dy", ".35em")
        .attr("x", d => d.children || d.data.pasangan ? -15 : 15)
        .style("text-anchor", d => d.children || d.data.pasangan ? "end" : "start")
        .text(d => d.data.name)
        .style("font-size", "12px")
        .style("font-weight", "bold");

    // Spouse labels
    node.filter(d => d.data.pasangan)
        .append("text")
        .attr("dy", "1.5em")
        .attr("x", 15)
        .style("text-anchor", "start")
        .text(d => `❤️ ${d.data.pasangan.name}`)
        .style("font-size", "10px")
        .style("fill", d.data.pasangan.gender === 'M' ? '#4A90E2' : '#E94B3C');

    // Tooltip on hover
    node.on("mouseover", function(event, d) {
        const tooltip = d3.select("body")
            .append("div")
            .attr("class", "tooltip")
            .style("position", "absolute")
            .style("background", "rgba(0,0,0,0.8)")
            .style("color", "white")
            .style("padding", "5px")
            .style("border-radius", "3px")
            .style("pointer-events", "none")
            .style("font-size", "12px");

        tooltip.html(`
            <strong>${d.data.name}</strong><br>
            Generasi: ${d.depth}<br>
            Status: ${d.data.status}<br>
            ${d.data.pasangan ? `Pasangan: ${d.data.pasangan.name}` : ''}
        `)
        .style("left", (event.pageX + 10) + "px")
        .style("top", (event.pageY - 10) + "px");
    })
    .on("mouseout", function() {
        d3.selectAll(".tooltip").remove();
    });

    // Zoom and pan
    const zoom = d3.zoom()
        .scaleExtent([0.1, 3])
        .on("zoom", function(event) {
            svg.attr("transform", event.transform);
        });

    d3.select("#familyTree svg").call(zoom);

    const data = [
  { id: "1", nama: "Mbah", ayah_id: null },
  { id: "2", nama: "Bapak", ayah_id: "1" },
  { id: "3", nama: "Ibu", ayah_id: null },
  { id: "4", nama: "Saya", ayah_id: "2" }
];

}

function convertToTreant(node) {
  let html = `<div class="couple">`;

  node.pasangan.forEach(p => {
    html += `
      <div class="person" onclick="showDetail('${p.id}')">
        <img src="${p.foto_url || 'https://via.placeholder.com/50'}"/>
        <div>${p.nama}</div>
      </div>
    `;
  });

  html += `</div>`;

  return {
    innerHTML: html,
    children: node.children.map(convertToTreant)
  };
}

function buildTree(data) {
  const map = {};
  const roots = [];

  data.forEach(p => {
    map[p.id] = { ...p, children: [] };
  });

  data.forEach(p => {
    if (p.ayah_id && map[p.ayah_id]) {
      map[p.ayah_id].children.push(map[p.id]);
    } else {
      roots.push(map[p.id]);
    }
  });

  // tambahkan pasangan ke node
  data.forEach(p => {
    if (p.pasangan_id && map[p.id]) {
      map[p.id].pasangan = map[p.pasangan_id];
    }
  });

  return roots;
}

const treeData = buildTree(data);

const chartConfig = {
  chart: {
    container: "#tree-container"
  },
  nodeStructure: convertToTreant(treeData[0])
};

new Treant(chartConfig);

function showDetail(id) {
  const orang = data.find(p => p.id === id);

  document.getElementById("modal").style.display = "block";
  document.getElementById("modal-name").innerText = orang.nama;
  document.getElementById("modal-status").innerText = orang.status;
  document.getElementById("modal-img").src = orang.foto_url;

  document.getElementById("modal-wa").href =
    "https://wa.me/" + orang.no_wa;
}

function buildCoupleTree(data) {
  const map = {};
  const used = new Set();

  data.forEach(p => {
    map[p.id] = { ...p, children: [] };
  });

  const nodes = [];

  data.forEach(p => {
    if (used.has(p.id)) return;

    let node = {
      pasangan: [],
      children: []
    };

    // kalau punya pasangan
    if (p.pasangan_id && map[p.pasangan_id]) {
      node.pasangan.push(map[p.id]);
      node.pasangan.push(map[p.pasangan_id]);

      used.add(p.id);
      used.add(p.pasangan_id);
    } else {
      node.pasangan.push(map[p.id]);
      used.add(p.id);
    }

    nodes.push(node);
  });

  // hubungan anak
  nodes.forEach(n => {
    n.pasangan.forEach(p => {
      data.forEach(child => {
        if (child.ayah_id === p.id) {
          const childNode = nodes.find(nn =>
            nn.pasangan.some(pp => pp.id === child.id)
          );
          if (childNode && !n.children.includes(childNode)) {
            n.children.push(childNode);
          }
        }
      });
    });
  });

  return nodes;
}

const treeData = buildCoupleTree(data);

const chartConfig = {
  chart: {
    container: "#tree-container"
  },
  nodeStructure: convertToTreant(treeData[0])
};

new Treant(chartConfig);
console.log("TREE JALAN");