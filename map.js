const years = {
  1121: {
    reign: "北宋 · 宣和三年冬",
    event: "燕京、云州都在辽境",
    situation: "开封是宋都。往北看，燕京在今天的北京，云州在今天的大同一带。再向东北，辽阳已归金。宋、辽、金、西夏同时存在。",
    choice: "你在开封，想去燕京找亲戚。先向往来的客商打听音信，在城里找份能按日结钱的活。",
    rulers: ["辽","辽","宋","宋","宋","宋"]
  },
  1123: {
    reign: "北宋 · 宣和五年夏",
    event: "宋接收燕京，云州仍在金",
    situation: "四月，金将燕京及六州交给宋。燕京改称燕山府。看图上这两个北方城址，燕、云此时各归一方。",
    choice: "若你住在燕京，写家信时把旧称燕京和新称燕山府都写上。替人记账，也先问清手上旧契写的是哪座城。",
    rulers: ["宋","金","宋","宋","宋","宋"]
  },
  1126: {
    reign: "北宋 · 靖康元年冬，开封城陷前",
    event: "燕京再度易手，开封被围",
    situation: "辽已亡，燕京又归金。开封仍是宋都，柴米却难以运入。图中取城陷前的时点，城内局势很快又有变化。",
    choice: "手中只剩一袋面，就先找能搭锅的人家。问清附近今天哪儿还有柴，哪家能用干活换熟食。",
    rulers: ["金","金","宋","宋","宋","宋"]
  },
  1161: {
    reign: "南宋 · 绍兴三十一年正月",
    event: "开封已属金，宋廷在临安",
    situation: "绍兴和议后，宋金东段以淮水为界。金已迁都中都，也就是燕京。回到第一章那场雪，发米的临安在今天的杭州。",
    choice: "若你从开封来临安，先向当地北方同乡问明发粮地点。开封的熟客和临安的东家，如今分处宋金两地。",
    rulers: ["金","金","金","金","宋","宋"]
  }
}
const cities = [
  ["燕京",116.36,39.9], ["云州",113.3,40.08], ["开封",114.35,34.8],
  ["京兆府",108.94,34.27], ["襄阳",112.15,32.03], ["杭州",120.15,30.26],
  ["兴庆府",106.23,38.48,"夏"], ["辽阳",123.17,41.27,"金"]
]
const realm = {宋:"song", 金:"jin", 辽:"liao", 夏:"xia"}
function position(node, lon, lat, [west,east,south,north]) {
  node.style.left = (lon-west)/(east-west)*100 + "%"
  node.style.top = (north-lat)/(north-south)*100 + "%"
}
let year = "1123"
function showYear() {
  const hash = location.hash.slice(1)
  if (Object.hasOwn(years, hash)) year = hash
  const state = years[year]
  for (const field of ["reign","event","situation","choice"]) {
    document.getElementById(field).textContent = state[field]
  }
  document.querySelectorAll(".years a").forEach(link=>{
    if (link.hash === "#"+year) link.setAttribute("aria-current","date")
    else link.removeAttribute("aria-current")
  })
  const names = year==="1161" ? ["中都","大同","开封","京兆府","襄阳","临安"] : []
  if(year==="1123") names[0]="燕山府"
  const points = cities.map(([city,lon,lat,fixed],i)=>{
    const power = fixed || state.rulers[i]
    const point = document.createElement("span")
    point.className = "point " + realm[power]
    point.textContent = (names[i] || city) + " · " + power
    position(point,lon,lat,[102,128,28,44.5])
    return point
  })
  document.getElementById("cities").replaceChildren(...points)
  document.getElementById("legend").textContent = (year==="1161"?"南宋":"北宋") + (year==="1121"||year==="1123"?"　辽":"") + "　金　西夏（夏）"
}
window.addEventListener("hashchange",showYear)
showYear()

// The two offsets place labels clear of adjacent seats on a 600 × 435 chart.
const prefectures = [
  ["幽","今北京城区，辽南京、宋燕山府所在",116.36,39.9,10,36,"song"],
  ["涿","河北涿州",115.97,39.48,-26,32,"song"],
  ["蓟","天津蓟州",117.41,40.04,33,14,"song"],
  ["顺","北京顺义",116.65,40.13,28,-21,"song"],
  ["檀","北京密云",116.84,40.38,42,-59,"song"],
  ["瀛","河北沧州河间一带",116.08,38.45,0,32,"zhou"],
  ["莫","河北任丘北，亦作鄚州",116.1,38.98,55,23,"zhou"],
  ["云","山西大同一带",113.3,40.08,-22,-29],
  ["应","山西应县",113.19,39.56,32,27],
  ["寰","山西朔州东",112.73,39.5,-29,-25],
  ["朔","山西朔州市区",112.43,39.33,-9,40],
  ["蔚","河北蔚县",114.59,39.84,-32,-16],
  ["新","河北涿鹿",115.22,40.38,-35,-17],
  ["妫","河北怀来",115.52,40.4,-22,33],
  ["儒","北京延庆",115.97,40.46,0,-58],
  ["武","河北张家口宣化",115.06,40.61,-49,-62]
]
const panel = document.getElementById("prefectures")
const lookup = document.getElementById("lookup")
for(const [name,modern,lon,lat,dx,dy,group="other"] of prefectures){
  const marker = document.createElement("div")
  marker.className = "marker " + group
  position(marker,lon,lat,[111.5,119,37.6,41.8])
  const leader = document.createElement("i")
  leader.style.width = Math.hypot(dx,dy)/6+"cqw"
  leader.style.transform = "rotate("+Math.atan2(dy,dx)+"rad)"
  const button = document.createElement("button")
  button.textContent = name+"州"
  button.style.left = dx/6+"cqw"
  button.style.top = dy/6+"cqw"
  button.setAttribute("aria-pressed","false")
  button.addEventListener("click",()=>{
    panel.querySelector('[aria-pressed="true"]')?.setAttribute("aria-pressed","false")
    button.setAttribute("aria-pressed","true")
    lookup.textContent = name+"州　·　"+modern
  })
  marker.append(leader,button)
  panel.append(marker)
}
panel.querySelector("button").click()
