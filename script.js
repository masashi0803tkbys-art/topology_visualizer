const TOKEN_DATA = {
    edge: {
        desc: "エッジは物体の輪郭や色面の境界（線としての性質）を定義します。",
        phases: {
            watercolor: "透明水彩では、絵の具の「溜まり」やハードエッジ・ソフトエッジの滲み具合として現れます。",
            pencil: "鉛筆画では、主線（アウトライン）の強さや濃さ、シャープなストロークとして現れます。",
            charcoal: "木炭画では、擦られていない芯の強い線や、ハイライトとの明確なコントラスト境界として現れます。"
        }
    },
    boundary: {
        desc: "バウンダリーは領域と領域を隔てる境界線（区切る性質）を定義します。",
        phases: {
            watercolor: "色が混ざり合わないようにする防染（マスキング）効果や、ウォッシュの明確な区切りとして作用します。",
            pencil: "ハッチングの向きが変わる面と面の境界線として作用します。",
            charcoal: "暗部と明部を分ける、はっきりとしたエッジラインとして作用します。"
        }
    },
    pixel: {
        desc: "ピクセルは画像の最小単位であり、粒度やデジタル的な鮮明さを定義します。",
        phases: {
            watercolor: "水彩紙の目の粗さ（テクスチャ）や、顔料の粒状化（グラニュレーション）として現れます。",
            pencil: "鉛筆の粉の細かさや、紙の凹凸に対する定着の粒度として現れます。",
            charcoal: "木炭の粉の粗さや、擦筆した際の微細なノイズ感として現れます。"
        }
    },
    voxel: {
        desc: "ボクセルは3次元空間における体積の最小単位であり、立体のブロック感を定義します。",
        phases: {
            watercolor: "平面的になりがちな水彩において、絵の具の厚みや、筆のタッチによる立体的な「塊（マッス）」として作用します。",
            pencil: "面の方向性を意識したブロック状のハッチングの集合体として作用します。",
            charcoal: "木炭の面塗りによる、ゴツゴツとした彫刻的な面の構成として作用します。"
        }
    },
    zone: {
        desc: "ゾーンは特定の性質（色、テクスチャ、役割）を持つ局所的な帯域や領域を定義します。",
        phases: {
            watercolor: "特定の色のウォッシュが施された帯域や、にじみが広がる特定のエリアとして現れます。",
            pencil: "特定のハッチングパターンが適用された帯（影の帯、ハイライトの帯）として現れます。",
            charcoal: "強く擦り込まれた帯域や、白抜き（消しゴム）された特定のゾーンとして現れます。"
        }
    },
    field: {
        desc: "フィールドは対象を包み込む広範な空間や、影響を及ぼす「場」を定義します。",
        phases: {
            watercolor: "背景の広大なウェット・イン・ウェットの滲みや、全体を包む色調（アンダートーン）として作用します。",
            pencil: "紙全体の余白や、空間の奥行きを感じさせる疎なタッチの広がりとして作用します。",
            charcoal: "画面全体を支配するトーン（空気感、埃っぽさ、光の場）として作用します。"
        }
    },
    area: {
        desc: "エリアは平面的な広がりや、面積を持つ範囲を定義します。",
        phases: {
            watercolor: "平塗り（フラットウォッシュ）された一定の面積を持つ色面として現れます。",
            pencil: "均一なトーンで塗られた2次元的な面として現れます。",
            charcoal: "擦筆で均された、テクスチャの少ない平滑な暗部/明部の面として現れます。"
        }
    },
    region: {
        desc: "リージョンは地理的、あるいは意味的に区分されたまとまりのある領域を定義します。",
        phases: {
            watercolor: "モチーフのパーツごとに塗り分けられた色面群として作用します。",
            pencil: "テクスチャの密度や種類が変わる、意味的なブロック（例：服の領域、肌の領域）として作用します。",
            charcoal: "明度差によって明確に分割された、空間内の大きなマッスのまとまりとして作用します。"
        }
    },
    district: {
        desc: "ディストリクトは境界によって明確に区切られた、人為的または規則的な区画を定義します。",
        phases: {
            watercolor: "マスキングテープや幾何学的な構成によって区切られた、硬い境界を持つ区画として現れます。",
            pencil: "パースペクティブグリッドに沿って分割されたような、規則的なハッチングの区画として現れます。",
            charcoal: "意図的にエッジを立てて切り出された、キュビズム的な鋭い面として現れます。"
        }
    },
    sphere: {
        desc: "スフィアは球状の位相、放射状の広がり、または球体的な光の回りを定義します。",
        phases: {
            watercolor: "水滴が落ちて円状に広がる滲みや、球体を表現するための丸みを帯びたグラデーションとして作用します。",
            pencil: "球体に沿った回り込むような曲線ハッチングや、ハイライトを中心に放射状に広がるトーンとして作用します。",
            charcoal: "柔らかくぼかされた球状の光の広がりや、丸みを感じさせるふくよかな明暗の移り変わりとして作用します。"
        }
    },
    incline: {
        desc: "インクラインは面が傾くことによる、光と影の斜面的な変化を定義します。",
        phases: {
            watercolor: "紙を傾けて絵の具を流したような方向性のある滲みや、斜面に沿った色の変化として現れます。",
            pencil: "面の傾きを表現するための、斜めに走る平行ハッチングの密度変化として現れます。",
            charcoal: "光の当たる角度の変化による、斜面上の滑らかなトーンの推移として現れます。"
        }
    },
    gradient: {
        desc: "グラディエントは色や明度の連続的で滑らかな階調変化を定義します。",
        phases: {
            watercolor: "グラデーションウォッシュ（水で徐々に薄める、または別の色に移行する）として作用します。",
            pencil: "筆圧のコントロールや線の密度の連続的な変化による、滑らかなトーン推移として作用します。",
            charcoal: "指や擦筆で完璧にぼかされた、無段階の明暗の階調として作用します。"
        }
    },
    grade: {
        desc: "グレードは連続的ではない、段階的な段差やレベル（明度やディテールの段階）を定義します。",
        phases: {
            watercolor: "絵の具が乾いた上から重ね塗り（グレージング）することでできる、段階的な色の層として現れます。",
            pencil: "2H, HB, 2Bなど硬度の違う鉛筆を使い分けたような、明確なトーンの段階（ポスタリゼーション的）として現れます。",
            charcoal: "軽く擦った面、強く擦った面、消しゴムで抜いた面といった、明度のステップ（階級）として現れます。"
        }
    },
    pitch: {
        desc: "ピッチは角度、勾配の急さ、またはパターンの間隔（波長）を定義します。",
        phases: {
            watercolor: "筆致の間隔や、紙の凹凸に対する顔料の沈み込みの周期性として作用します。",
            pencil: "ハッチングの線の間隔（ピッチ）の広さ・狭さ、またはストロークの角度として作用します。",
            charcoal: "木炭を寝かせて引いた際の、紙の目が出るテクスチャの間隔や、斜線の急勾配として作用します。"
        }
    }
};

document.addEventListener('DOMContentLoaded', () => {
    const styleBtns = document.querySelectorAll('.style-btn');
    const tokenSelector = document.getElementById('token-selector');
    const weightSlider = document.getElementById('weight-slider');
    const weightValue = document.getElementById('weight-value');
    const weightBadge = document.getElementById('weight-badge');
    const visualizerNode = document.getElementById('visualizer-node');
    const canvas = document.getElementById('effect-canvas');
    const ctx = canvas.getContext('2d');
    const baseImage = document.getElementById('base-image');

    let currentStyle = 'watercolor';
    let currentToken = 'edge';
    let currentWeight = 0;

    // Initialize Canvas size once image loads
    baseImage.onload = () => {
        canvas.width = baseImage.clientWidth || 600;
        canvas.height = baseImage.clientHeight || 400;
        applyVisualEffect();
    };
    if(baseImage.complete) baseImage.onload();

    // Style Selection
    styleBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            styleBtns.forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');
            currentStyle = e.target.dataset.style;
            
            // Update base style classes
            visualizerNode.className = `visualizer style-${currentStyle}`;
            updateAnalysisText();
            applyVisualEffect();
        });
    });

    // Token Selection
    tokenSelector.addEventListener('change', (e) => {
        currentToken = e.target.value;
        updateAnalysisText();
        applyVisualEffect();
    });

    // Weight Slider
    weightSlider.addEventListener('input', (e) => {
        currentWeight = parseFloat(e.target.value);
        weightValue.textContent = currentWeight > 0 ? `+${currentWeight}` : currentWeight;
        
        weightBadge.className = 'status-badge';
        if (currentWeight > 0) {
            weightBadge.classList.add('positive');
            weightBadge.textContent = `Positive (+${currentWeight})`;
        } else if (currentWeight < 0) {
            weightBadge.classList.add('negative');
            weightBadge.textContent = `Negative (${currentWeight})`;
        } else {
            weightBadge.textContent = 'Base (0)';
        }
        
        applyVisualEffect();
    });

    function updateAnalysisText() {
        document.getElementById('current-token-name').textContent = currentToken;
        document.getElementById('token-description').textContent = TOKEN_DATA[currentToken].desc;
        document.getElementById('phase-description').textContent = TOKEN_DATA[currentToken].phases[currentStyle];
    }

    // Initialize text
    updateAnalysisText();
    visualizerNode.className = `visualizer style-${currentStyle}`;

    // Apply visual simulation via Canvas and CSS overrides
    function applyVisualEffect() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        if (currentWeight === 0) return; // Base state, no canvas overlay needed
        
        const absWeight = Math.abs(currentWeight);
        const sign = Math.sign(currentWeight);

        // Map tokens to visual canvas effects to simulate the "Phase"
        switch(currentToken) {
            case 'pixel':
            case 'voxel':
                if (sign > 0) {
                    // Positive: Pixelation / Blockiness
                    const pixelSize = Math.max(2, absWeight * 15);
                    ctx.drawImage(baseImage, 0, 0, canvas.width / pixelSize, canvas.height / pixelSize);
                    ctx.imageSmoothingEnabled = false;
                    ctx.drawImage(canvas, 0, 0, canvas.width / pixelSize, canvas.height / pixelSize, 0, 0, canvas.width, canvas.height);
                    ctx.imageSmoothingEnabled = true; // reset
                    ctx.globalAlpha = absWeight * 0.5; // Blend it
                } else {
                    // Negative: Smooth / Anti-aliased (simulated by blurring)
                    ctx.filter = `blur(${absWeight * 3}px)`;
                    ctx.drawImage(baseImage, 0, 0, canvas.width, canvas.height);
                    ctx.filter = 'none';
                    ctx.globalAlpha = absWeight * 0.8;
                }
                break;

            case 'edge':
            case 'boundary':
                if (sign > 0) {
                    // Positive: Outline / Edge enhancement (simulated with composite operations)
                    ctx.filter = `contrast(${100 + absWeight*100}%)`;
                    ctx.drawImage(baseImage, 0, 0, canvas.width, canvas.height);
                    ctx.globalCompositeOperation = 'difference';
                    ctx.drawImage(baseImage, 1, 1, canvas.width, canvas.height);
                    ctx.globalCompositeOperation = 'source-over';
                    ctx.filter = 'none';
                    ctx.globalAlpha = absWeight * 0.5;
                } else {
                    // Negative: Soft edges (blurring high contrast areas)
                    ctx.filter = `blur(${absWeight * 4}px)`;
                    ctx.drawImage(baseImage, 0, 0, canvas.width, canvas.height);
                    ctx.filter = 'none';
                    ctx.globalAlpha = absWeight;
                }
                break;

            case 'gradient':
            case 'incline':
            case 'grade':
            case 'pitch':
                // Directional phase modifications
                const grad = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
                if (sign > 0) {
                    grad.addColorStop(0, `rgba(255, 255, 255, ${absWeight * 0.4})`);
                    grad.addColorStop(1, `rgba(0, 0, 0, ${absWeight * 0.6})`);
                } else {
                    grad.addColorStop(0, `rgba(100, 100, 100, ${absWeight * 0.5})`);
                    grad.addColorStop(1, `rgba(100, 100, 100, ${absWeight * 0.5})`); // Flattening gradient
                }
                ctx.fillStyle = grad;
                ctx.globalCompositeOperation = currentStyle === 'watercolor' ? 'overlay' : 'multiply';
                ctx.fillRect(0, 0, canvas.width, canvas.height);
                ctx.globalCompositeOperation = 'source-over';
                break;

            case 'zone':
            case 'field':
            case 'area':
            case 'region':
            case 'district':
                // Creating segmented blocks or fields (simulated grid)
                const gridSize = currentToken === 'field' ? 200 : (currentToken === 'district' ? 50 : 100);
                if (sign > 0) {
                    ctx.strokeStyle = `rgba(255,255,255, ${absWeight * 0.3})`;
                    ctx.lineWidth = 2;
                    for (let x = 0; x < canvas.width; x += gridSize) {
                        for (let y = 0; y < canvas.height; y += gridSize) {
                            if (Math.random() > 0.5) {
                                ctx.fillStyle = `rgba(${Math.random()*255}, ${Math.random()*255}, ${Math.random()*255}, ${absWeight * 0.2})`;
                                ctx.fillRect(x, y, gridSize, gridSize);
                            }
                            ctx.strokeRect(x, y, gridSize, gridSize);
                        }
                    }
                } else {
                    // Negative breaks the zoning (uniform wash)
                    ctx.fillStyle = `rgba(150, 150, 150, ${absWeight * 0.4})`;
                    ctx.fillRect(0, 0, canvas.width, canvas.height);
                }
                break;

            case 'sphere':
                // Radial lighting/distortion phase
                const cx = canvas.width / 2;
                const cy = canvas.height / 2;
                const rGrad = ctx.createRadialGradient(cx, cy, 10, cx, cy, canvas.width/1.5);
                if (sign > 0) {
                    rGrad.addColorStop(0, `rgba(255, 255, 255, ${absWeight * 0.5})`);
                    rGrad.addColorStop(1, `rgba(0, 0, 0, ${absWeight * 0.6})`);
                } else {
                    rGrad.addColorStop(0, `rgba(0, 0, 0, ${absWeight * 0.4})`);
                    rGrad.addColorStop(1, `rgba(255, 255, 255, ${absWeight * 0.4})`); // Inverted/flattened sphere
                }
                ctx.fillStyle = rGrad;
                ctx.globalCompositeOperation = 'overlay';
                ctx.fillRect(0, 0, canvas.width, canvas.height);
                ctx.globalCompositeOperation = 'source-over';
                break;
        }
    }
});
