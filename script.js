// ALPSWOOD Analytic Dashboard Logic
// Author: Antigravity Agent
document.addEventListener('DOMContentLoaded', () => {
    initDashboard();
});
function initDashboard() {
    renderCompetitors('all');
    renderComparisonTable();
    setupEventListeners();
    setupScrollReveal();
}
/* =========================================
   DATA: Market Research Database
   ========================================= */
const competitors = [
    {
        id: "woodstore",
        name: "우드스토어",
        engName: "Wood Store",
        category: "special",
        tags: ["합성목재", "시공전문", "공장직영"],
        summary: "단순 세트 판매가 아닌 '평당 견적' 및 '시공 연계'를 통해 객단가를 극대화하는 합성목재 전문몰.",
        details: {
            overview: "합성목재(WPC) 데크, 휀스, 난간재를 주력으로 하며, '자재+시공' 솔루션을 제공함.",
            strategy: "<ul><li><strong>Pricing:</strong> '공장 직영' 프레임으로 가성비 강조.</li><li><strong>Hook:</strong> '시공 문의 환영' 배너를 통해 고수익 시공 계약으로 유도.</li></ul>",
            ux: "상세페이지 상단에 실제 시공 전후(Before/After) 사진을 배치하여 설치 효과를 직관적으로 보여줌.",
            keywords: "합성목재, 데크시공, 방부목대체, 전원주택데크"
        },
        comparison: {
            price: "Mid-Range",
            target: "시공 의뢰 고객",
            diff: "시공 연계 솔루션",
            weakness: "자재 단품 경쟁력 약함"
        }
    },
    {
        id: "dokdo",
        name: "독도철강목재",
        engName: "Dokdo Steel & Wood",
        category: "material",
        tags: ["건축자재", "슁글/철물", "원스톱"],
        summary: "목재뿐만 아니라 철물, 슁글, 단열재까지 한 번에 구매 가능한 '건축 자재 백화점' 모델.",
        details: {
            overview: "건축 내외장재 전반을 취급. 전문 건설업자나 셀프 건축 러(Pro-sumer)가 주요 타깃.",
            strategy: "<ul><li><strong>Keyword:</strong> '육각슁글', '방수시트' 등 전문 자재 명칭 사용.</li><li><strong>Stock:</strong> 압도적인 재고 보유량과 구색 다양성으로 승부.</li></ul>",
            ux: "감성보다는 규격(Spec)표와 재고 사진 위주의 투박하지만 신뢰감 주는 B2B 스타일.",
            keywords: "슁글, 방수시트, 구조목, 건축자재"
        },
        comparison: {
            price: "Low (Bulk)",
            target: "전문 업자/건축주",
            diff: "압도적 구색 (One-stop)",
            weakness: "초보자 진입 장벽 높음"
        }
    },
    {
        id: "amazon",
        name: "아마존우드",
        engName: "Amazon Wood",
        category: "diy",
        tags: ["DIY재단", "집성목", "가구만들기"],
        summary: "고객 맞춤형 '재단 서비스'를 킬러 콘텐츠로 내세워 DIY 유저들을 사로잡은 케이스.",
        details: {
            overview: "집성목, 인테리어 판재 위주. 초보자도 쉽게 접근 가능한 DIY 친화적 목재소.",
            strategy: "<ul><li><strong>Service:</strong> 원하는 사이즈로 정확히 잘라주는 '정밀 재단' 서비스.</li><li><strong>Review:</strong> '똥손도 성공했다'는 식의 일반인 성공 후기 대거 확보.</li></ul>",
            ux: "목재 등급(A/AA)에 대한 친절한 설명과 꼼꼼한 포장 상태 강조.",
            keywords: "책상상판, 원목선반, 나무재단, 침대프레임제작"
        },
        comparison: {
            price: "Mid",
            target: "DIY 초보/취미",
            diff: "개인화 재단 서비스",
            weakness: "공수(인건비) 과다 투입"
        }
    },
    {
        id: "darwin",
        name: "다윈씨엔아이",
        engName: "Darwin C&I",
        category: "special",
        tags: ["신소재", "미네랄데크", "관급자재"],
        summary: "천연목의 단점을 완벽 보완한 '미네랄 데크' 등 고기능성 신소재로 프리미엄 시장 공략.",
        details: {
            overview: "일반 방부목이 아닌 고가의 합성/미네랄 데크 위주. 관공서나 고급 주택 타깃.",
            strategy: "<ul><li><strong>Tech:</strong> 수분 흡수율, 충격 강도 테스트 등 '데이터'로 설득.</li><li><strong>LCC:</strong> 비싸지만 유지보수 비용 0원을 강조하여 생애주기 비용 소구.</li></ul>",
            ux: "과학 실험실 같은 성능 테스트 영상과 그래프 활용.",
            keywords: "미네랄데크, 반영구데크, 수영장데크, 합성목재"
        },
        comparison: {
            price: "High (Premium)",
            target: "관공서/고급주택",
            diff: "독점적 신소재 기술",
            weakness: "높은 초기 진입 가격"
        }
    },
    {
        id: "woodnrock",
        name: "우드엔락",
        engName: "WoodnRock",
        category: "special",
        tags: ["영상콘텐츠", "이지휀스", "공장직영"],
        summary: "유튜브 시공 가이드 영상과 스마트스토어를 완벽하게 연동하여 신뢰도와 체류시간 확보.",
        details: {
            overview: "합성목재 휀스, 가림막 등 셀프 설치 가능한 모듈형 제품 주력.",
            strategy: "<ul><li><strong>Video Commerce:</strong> 상세페이지 최상단에 시공 유튜브 영상 배치.</li><li><strong>Niche:</strong> '전원주택 사생활 보호'라는 명확한 문제 해결 키워드 공략.</li></ul>",
            ux: "영상을 보면서 따라 하면 누구나 설치할 수 있다는 자신감 부여.",
            keywords: "전원주택울타리, 가림막휀스, 셀프시공휀스"
        },
        comparison: {
            price: "Mid-High",
            target: "전원주택 거주자",
            diff: "영상 콘텐츠 파워",
            weakness: "제한된 품목(휀스 위주)"
        }
    },
    {
        id: "mainwood",
        name: "메인우드",
        engName: "Main Wood",
        category: "diy",
        tags: ["데스크테리어", "소품", "감성"],
        summary: "목재상이 아닌 '라이프스타일 브랜드'. 데스크 셋업용 소품으로 고부가가치 창출.",
        details: {
            overview: "모니터 받침대, 팜레스트 등 완성형 소목공 제품.",
            strategy: "<ul><li><strong>Design:</strong> '데스크테리어' 트렌드에 맞춰 인스타그래머블한 연출.</li><li><strong>Pricing:</strong> 작은 나무 조각을 '감성 소품'으로 브랜딩하여 고마진 확보.</li></ul>",
            ux: "화이트/우드 톤의 깔끔하고 미니멀한 상세페이지.",
            keywords: "데스크셋업, 모니터받침대, 원목소품, 집꾸미기"
        },
        comparison: {
            price: "High (Margin)",
            target: "MZ세대/재택근무자",
            diff: "감성 브랜딩",
            weakness: "자재 판매 확장성 낮음"
        }
    },
    {
        id: "ewood",
        name: "이우드",
        engName: "E-Wood",
        category: "special",
        tags: ["템바보드", "인테리어", "디자인월"],
        summary: "화이버우드, 템바보드 등 벽면 마감재에 특화하여 인테리어 시장의 '디자인 니즈' 공략.",
        details: {
            overview: "단순 평면 자재가 아닌 입체감 있는 '디자인 루바/보드' 전문.",
            strategy: "<ul><li><strong>Trend:</strong> 상업 공간(카페) 인테리어 트렌드인 '템바보드' 선점.</li><li><strong>Visual:</strong> 시공 후 확 달라진 공간 분위기를 보여주는 포트폴리오 중심.</li></ul>",
            ux: "자재 단독 샷보다 시공 완료된 인테리어 뷰(Scene) 위주 구성.",
            keywords: "템바보드, 아트월, 카페인테리어, 벽면마감"
        },
        comparison: {
            price: "High",
            target: "상업 인테리어/리모델링",
            diff: "트렌디한 디자인 자재",
            weakness: "유행 민감도 높음"
        }
    },
    {
        id: "mokjae",
        name: "목재나라",
        engName: "Mokjae Nara",
        category: "material",
        tags: ["기초자재", "다루끼", "물류창고"],
        summary: "다루끼, 투바이 등 가장 기초적인 자재를 시장 표준가에 공급하는 전형적인 자재상 모델.",
        details: {
            overview: "건축 현장에 필수적인 Bone Material(뼈대 자재) 위주.",
            strategy: "<ul><li><strong>Volume:</strong> 박리다매와 고정 거래처 확보를 통한 물량 소화.</li><li><strong>Standard:</strong> 특별한 전략보다는 '있을 거 다 있다'는 가용성 어필.</li></ul>",
            ux: "텍스트 리스트형 UI로 주문 속도와 편의성에 집중.",
            keywords: "소송각재, MDF, 합판, 석고보드"
        },
        comparison: {
            price: "Market Standard",
            target: "목수/현장납품",
            diff: "기본기 충실",
            weakness: "낮은 마진/치열한 경쟁"
        }
    },
    {
        id: "woodmaru",
        name: "우드마루",
        engName: "Wood Maru",
        category: "material",
        tags: ["바닥재", "강마루", "시공패키지"],
        summary: "브랜드 마루(구정, 동화) 대리점 형태와 자체 시공 인력을 결합한 바닥재 전문몰.",
        details: {
            overview: "강마루, 강화마루, 원목마루 등 Flooring 전문.",
            strategy: "<ul><li><strong>Package:</strong> '평당 자재+시공비' 패키지 가격 제시.</li><li><strong>Network:</strong> '전국 시공 가능' 네트워크를 강점으로 내세움.</li></ul>",
            ux: "무료 견적 상담 버튼과 시공 예약 캘린더 기능 강조.",
            keywords: "강마루시공, 아파트바닥재, 헤링본마루"
        },
        comparison: {
            price: "Package Deal",
            target: "이사/리모델링 고객",
            diff: "전국 시공 네트워크",
            weakness: "시공 품질의 균일성 관리"
        }
    },
    {
        id: "jaywood",
        name: "제이J우드",
        engName: "Jay J Wood",
        category: "diy",
        tags: ["우드슬랩", "희소성", "장인정신"],
        summary: "세상에 하나뿐인 '우드슬랩' 테이블 상판을 예술 작품처럼 판매하는 하이엔드 전략.",
        details: {
            overview: "고가의 원목 테이블 상판(Slab).",
            strategy: "<ul><li><strong>Premium:</strong> 옹이와 크랙을 '자연의 예술'로 포장하여 가치 상승.</li><li><strong>Branding:</strong> 장인의 건조 기술과 오일 마감 과정을 스토리텔링.</li></ul>",
            ux: "쇼핑몰이라기보다 '온라인 갤러리' 같은 고해상도 이미지 중심.",
            keywords: "우드슬랩, 스타벅스테이블, 통원목식탁"
        },
        comparison: {
            price: "Very High",
            target: "고급 취향 소비자",
            diff: "대체 불가한 희소성",
            weakness: "재고의 비표준화"
        }
    }
];
/* =========================================
   LOGIC: Rendering & Interaction
   ========================================= */
// Render Competitor Cards
function renderCompetitors(filter) {
    const grid = document.getElementById('competitor-grid');
    grid.innerHTML = ''; // Clear existing
    let filtered = competitors;
    if (filter !== 'all') {
        filtered = competitors.filter(c => c.category === filter);
    }
    filtered.forEach(item => {
        const card = document.createElement('div');
        card.className = 'competitor-card fade-in-up';
        card.onclick = () => openModal(item);
        const tagsHtml = item.tags.map(tag => `<span class="tag">${tag}</span>`).join('');
        card.innerHTML = `
            <h3>${item.name}</h3>
            <div class="tags">${tagsHtml}</div>
            <p class="summary">${item.summary}</p>
            <div style="margin-top:1rem; text-align:right;">
                <span style="font-size:0.8rem; color:var(--accent-gold);">Click for Analysis →</span>
            </div>
        `;
        grid.appendChild(card);
    });
}
// Render Comparison Table
function renderComparisonTable() {
    const tbody = document.getElementById('comparison-table-body');
    const targetCompIds = ['woodstore', 'amazon', 'mokjae', 'woodnrock', 'jaywood']; // Select top 5 for table to avoid clutter
    // Add ALPSWOOD first
    let html = `
        <tr style="background:rgba(210,160,99,0.1); border-left: 2px solid var(--accent-gold);">
            <td><strong>ALPSWOOD (Target)</strong></td>
            <td>Hybrid (Low Entry, High Service)</td>
            <td>DIY Beginners & B2B</td>
            <td style="color:var(--accent-gold);">Trust & Content Service</td>
            <td>Review Count (Startup)</td>
        </tr>
    `;
    competitors.forEach(c => {
        if (targetCompIds.includes(c.id)) {
            html += `
                <tr>
                    <td>${c.name}</td>
                    <td>${c.comparison.price}</td>
                    <td>${c.comparison.target}</td>
                    <td>${c.comparison.diff}</td>
                    <td style="color:#ff6b6b;">${c.comparison.weakness}</td>
                </tr>
            `;
        }
    });
    tbody.innerHTML = html;
}
// Filter Logic
function setupEventListeners() {
    const filters = document.querySelectorAll('.filter-btn');
    filters.forEach(btn => {
        btn.addEventListener('click', (e) => {
            // Remove active class
            filters.forEach(f => f.classList.remove('active'));
            // Add active class
            e.target.classList.add('active');
            // Render
            renderCompetitors(e.target.dataset.filter);
        });
    });
    // Modal Close
    document.querySelector('.close-modal').addEventListener('click', closeModal);
    document.querySelector('.modal-overlay').addEventListener('click', (e) => {
        if (e.target.classList.contains('modal-overlay')) closeModal();
    });
    // ESC key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeModal();
    });
    // Modal Tabs
    const tabs = document.querySelectorAll('.tab-btn');
    tabs.forEach(tab => {
        tab.addEventListener('click', (e) => {
            const targetId = e.target.dataset.tab;
            // UI Update
            tabs.forEach(t => t.classList.remove('active'));
            e.target.classList.add('active');
            // Content Update
            document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
            document.getElementById(`tab-${targetId}`).classList.add('active');
        });
    });
    // Hover effect on Map Dots to highlight comparison
    const mapDots = document.querySelectorAll('.competitor-dot');
    mapDots.forEach(dot => {
        dot.addEventListener('mouseenter', () => {
            dot.style.zIndex = 100;
        });
    });
}
/* =========================================
   MODAL LOGIC
   ========================================= */
function openModal(data) {
    const modal = document.getElementById('detail-modal');
    // Inject Data
    modal.querySelector('.modal-category-badge').innerText = data.engName;
    modal.querySelector('.modal-title').innerText = data.name;
    modal.querySelector('.modal-tags').innerHTML = data.tags.map(t => `<span style="margin-right:0.5rem; color:var(--text-muted);">#${t}</span>`).join('');
    // Inject Tab Content
    document.getElementById('tab-overview').innerHTML = `
        <h4 style="color:var(--accent-gold);">Business Summary</h4>
        <p>${data.summary}</p>
        <br>
        <h4 style="color:var(--accent-gold);">Core Analysis</h4>
        <p>${data.details.overview}</p>
        <div style="margin-top:1rem; padding:1rem; background:rgba(255,255,255,0.05); border-radius:8px;">
            <strong>Target:</strong> ${data.comparison.target} <br>
            <strong>Price Model:</strong> ${data.comparison.price}
        </div>
    `;
    document.getElementById('tab-strategy').innerHTML = `
        <h4 style="color:var(--accent-gold);">Strategic Mechanism</h4>
        ${data.details.strategy}
        <br>
        <div style="padding:1rem; border-left:2px solid var(--accent-gold);">
            <strong>Differentiation:</strong> ${data.comparison.diff}
        </div>
    `;
    document.getElementById('tab-ux').innerHTML = `
        <h4 style="color:var(--accent-gold);">UX & Content Pattern</h4>
        <p>${data.details.ux}</p>
        <br>
        <strong>Weakness / Pain Point:</strong>
        <p style="color:#ff6b6b;">${data.comparison.weakness}</p>
    `;
    document.getElementById('tab-keywords').innerHTML = `
        <h4 style="color:var(--accent-gold);">Top Keywords</h4>
        <div style="display:flex; flex-wrap:wrap; gap:0.5rem; margin-top:0.5rem;">
            ${data.details.keywords.split(',').map(k =>
        `<span style="background:rgba(88, 166, 255, 0.1); color:#58a6ff; padding:2px 8px; border-radius:4px; font-size:0.9rem;">${k.trim()}</span>`
    ).join('')}
        </div>
        <br>
        <p style="font-size:0.8rem; color:var(--text-muted);">* Based on Naver Shopping Search Analysis</p>
    `;
    // Reset Tabs
    document.querySelector('.tab-btn[data-tab="overview"]').click();
    // Show
    modal.classList.add('active');
}
function closeModal() {
    document.getElementById('detail-modal').classList.remove('active');
}
/* =========================================
   ANIMATION: Scroll Reveal
   ========================================= */
function setupScrollReveal() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible'); // You can add specific animation classes here
                entry.target.style.opacity = 1;
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1 });
    document.querySelectorAll('.scroll-reveal').forEach(section => {
        section.style.opacity = 0;
        section.style.transform = 'translateY(30px)';
        section.style.transition = 'all 0.8s ease-out';
        observer.observe(section);
    });
    // Animate map dots
    setTimeout(() => {
        document.querySelectorAll('.competitor-dot').forEach((dot, index) => {
            setTimeout(() => {
                dot.style.opacity = 1;
                dot.style.transform = 'translate(-50%, -50%) scale(1)';
            }, index * 100);
        });
    }, 1000);
}