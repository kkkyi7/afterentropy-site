import { useEffect, useMemo, useState } from 'react';
import { ArrowRight, ArrowUpRight, Cpu, Film, Play, Radar, SlidersHorizontal } from 'lucide-react';
import { GlassButton, GlassCard, GlassTabs } from '@/components/liquid-glass';
import {
  GlassPopover,
  GlassPopoverClose,
  GlassPopoverContent,
  GlassPopoverDescription,
  GlassPopoverTitle,
  GlassPopoverTrigger,
} from '@/components/liquid-glass/glass-popover';
import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider';
import { Switch } from '@/components/liquid-glass/controls/Switch';

type ApsStrategy = 'edd' | 'freeze' | 'min-setup';
type RadarTab = 'radar' | 'breakdown';

const APS_PRESETS: Record<
  ApsStrategy,
  { name: string; otd: string; setupMin: string; util: string; note: string }
> = {
  edd: {
    name: 'EDD 交期优先',
    otd: '100% (5/5)',
    setupMin: '95 min',
    util: '86.4%',
    note: '严格按承诺交期拉动，保障常规订单零延期，但跨品规频繁切换产生额外换线损耗。',
  },
  freeze: {
    name: '急单冻结插单',
    otd: '100% (急单 T+0)',
    setupMin: '75 min',
    util: '89.2%',
    note: '锁定 T+4h 近期冻结区不动摇，将紧急插单精准嵌入 SMT-02 空窗，消除产线频繁拆单震荡。',
  },
  'min-setup': {
    name: '最小换线成本',
    otd: '80% (1 单顺延)',
    setupMin: '35 min',
    util: '94.1%',
    note: '同族锡膏与治具连续合批生产，换线耗时压缩 63%，直观暴露效率与单笔交期的权衡边界。',
  },
};

export default function DemosInstruments() {
  const [isDark, setIsDark] = useState<boolean>(() => {
    if (typeof document === 'undefined') return false;
    return document.documentElement.dataset.theme === 'dark';
  });

  useEffect(() => {
    const syncTheme = () => {
      setIsDark(document.documentElement.dataset.theme === 'dark');
    };
    syncTheme();
    const onThemeEvent = (e: Event) => {
      const detail = (e as CustomEvent<string>).detail;
      if (detail === 'dark' || detail === 'light') {
        setIsDark(detail === 'dark');
      } else {
        syncTheme();
      }
    };
    window.addEventListener('ae-theme-change', onThemeEvent);
    const mo = new MutationObserver(syncTheme);
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme', 'class'] });
    return () => {
      window.removeEventListener('ae-theme-change', onThemeEvent);
      mo.disconnect();
    };
  }, []);

  const controlTheme = isDark ? 'dark' : 'light';
  const switchColor = isDark ? '#3291ff' : '#18181b';
  const sliderColor = isDark ? '#e4e4e7' : '#18181b';

  // 1. APS Simulator Quick Strategy Preview
  const [apsStrategy, setApsStrategy] = useState<ApsStrategy>('freeze');
  const apsInfo = APS_PRESETS[apsStrategy];

  // 2. Offline PMO Calendar & Critical Path Toggles
  const [skipCnHolidays, setSkipCnHolidays] = useState(true);
  const [highlightRisk, setHighlightRisk] = useState(true);

  // 3. LiveSub Desktop Subtitle Overlay Preview
  const [bilingual, setBilingual] = useState(true);
  const [clickThrough, setClickThrough] = useState(true);
  const [subFontSize, setSubFontSize] = useState(15);

  // 4. Topic Radar & Video Shot Breakdown Preview
  const [radarTab, setRadarTab] = useState<RadarTab>('breakdown');
  const [sceneThreshold, setSceneThreshold] = useState(27);

  const shotMetrics = useMemo(() => {
    // Realistic inverse relationship around the 37-shot S16 benchmark at threshold 27
    const shots = Math.max(18, Math.min(64, Math.round(37 * (27 / sceneThreshold))));
    const avgSec = (196 / shots).toFixed(1);
    return { shots, avgSec };
  }, [sceneThreshold]);

  return (
    <div className="space-y-12">
      {/* Band 01: 2 Live Browser Instruments */}
      <div>
        <div className="mb-6 flex flex-wrap items-baseline justify-between gap-4">
          <h2 className="m-0 font-display text-[22px] font-normal tracking-[-0.015em] text-[var(--foreground)]">
            浏览器直开工具
          </h2>
          <span className="font-mono text-[11.5px] tracking-[0.06em] text-[var(--faint)]">
            01 / 在线可交互运行
          </span>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Card 1: APS Replay Simulator */}
          <article className="flex flex-col overflow-hidden rounded-[24px] border border-[var(--border)] bg-[var(--surface)] transition-[border-color] hover:border-[var(--border-strong)]">
            <div className="relative border-b border-[var(--border)] bg-[var(--stage)] px-6 py-5">
              <div className="stage-grid pointer-events-none absolute inset-0" aria-hidden="true" />
              <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 font-mono text-[11.5px]">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--surface)] px-2.5 py-0.5 font-medium text-[var(--foreground)]">
                  <span className="size-1.5 rounded-full bg-[#007044] dark:bg-[#4fd6a0]" aria-hidden="true" />
                  在线模拟器
                </span>
                <span className="text-[var(--muted-foreground)]">工业排程 · 通用脱敏版</span>
              </div>
              <h3 className="relative z-10 mt-3 mb-0 font-display text-[24px] leading-snug font-normal tracking-[-0.015em] text-[var(--foreground)]">
                APS 有限产能排程回放器
              </h3>
            </div>

            <div className="flex flex-1 flex-col p-6">
              <p className="mt-0 mb-4 text-[14.5px] leading-[1.7] text-[var(--muted-foreground)]">
                模拟精密电子工厂（<strong className="font-medium text-[var(--foreground)]">SMT 贴片 → DIP 插件 → 整机组装</strong>，4 台瓶颈设备，5 张工单含 1 张紧急插单），把黑盒求解拆成 <strong className="font-medium text-[var(--foreground)]">层 → 序 → 批 → 机 → 尾</strong> 五步逐帧回放。
              </p>

              {/* Interactive Strategy Switcher powered by GlassTabs */}
              <div className="mb-5 rounded-2xl border border-[var(--border)] bg-[var(--stage)] p-4">
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-[11px] text-[var(--faint)]">策略规则预览</span>
                  <div className="max-w-full overflow-x-auto">
                    <GlassTabs<ApsStrategy>
                      aria-label="排程策略预览"
                      size="sm"
                      value={apsStrategy}
                      onValueChange={(v) => {
                        window.__aeAudio?.play('tick');
                        setApsStrategy(v);
                      }}
                      options={[
                        { value: 'edd', label: '交期优先' },
                        { value: 'freeze', label: '急单冻结插单' },
                        { value: 'min-setup', label: '最小换线' },
                      ]}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-3 divide-x divide-[var(--border)] overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)]">
                  <div className="px-3 py-2">
                    <div className="font-mono text-[10.5px] text-[var(--faint)]">准时交付</div>
                    <div className="mt-0.5 font-mono text-[13px] font-semibold text-[var(--foreground)]">
                      {apsInfo.otd}
                    </div>
                  </div>
                  <div className="px-3 py-2">
                    <div className="font-mono text-[10.5px] text-[var(--faint)]">累计换线</div>
                    <div className="mt-0.5 font-mono text-[13px] font-semibold text-[var(--foreground)]">
                      {apsInfo.setupMin}
                    </div>
                  </div>
                  <div className="px-3 py-2">
                    <div className="font-mono text-[10.5px] text-[var(--faint)]">瓶颈负荷</div>
                    <div className="mt-0.5 font-mono text-[13px] font-semibold text-[var(--foreground)]">
                      {apsInfo.util}
                    </div>
                  </div>
                </div>
                <p className="mt-2.5 mb-0 text-[12.5px] leading-relaxed text-[var(--muted-foreground)]">
                  {apsInfo.note}
                </p>
              </div>

              <div className="mt-auto flex flex-wrap items-center gap-3 border-t border-[var(--border)] pt-4">
                <GlassButton
                  asChild
                  size="md"
                  material="tinted"
                  icon={<Play className="size-3.5 fill-current" />}
                  iconPosition="start"
                  className="bg-[#0b0b0c] text-white dark:bg-[#f4f4f5] dark:text-[#08090a]"
                >
                  <a href="/demos/aps-replay/">启动排程回放器</a>
                </GlassButton>
                <GlassButton asChild size="md" material="clear" icon={<ArrowRight />}>
                  <a href="/writing/multi-agent-retrospective/">阅读建模工程复盘</a>
                </GlassButton>
              </div>
            </div>
          </article>

          {/* Card 2: Offline PMO Gantt Workbench */}
          <article className="flex flex-col overflow-hidden rounded-[24px] border border-[var(--border)] bg-[var(--surface)] transition-[border-color] hover:border-[var(--border-strong)]">
            <div className="relative border-b border-[var(--border)] bg-[var(--stage)] px-6 py-5">
              <div className="stage-grid pointer-events-none absolute inset-0" aria-hidden="true" />
              <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 font-mono text-[11.5px]">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--surface)] px-2.5 py-0.5 font-medium text-[var(--foreground)]">
                  <span className="size-1.5 rounded-full bg-[#007044] dark:bg-[#4fd6a0]" aria-hidden="true" />
                  在线工作台
                </span>
                <span className="text-[var(--muted-foreground)]">PMO · React + SheetJS</span>
              </div>
              <h3 className="relative z-10 mt-3 mb-0 font-display text-[24px] leading-snug font-normal tracking-[-0.015em] text-[var(--foreground)]">
                离线 PMO 项目甘特工作台
              </h3>
            </div>

            <div className="flex flex-1 flex-col p-6">
              <p className="mt-0 mb-4 text-[14.5px] leading-[1.7] text-[var(--muted-foreground)]">
                写给项目经理与实施顾问的零后端本地工具：一份项目数据、一处改处处改，支持 Excel 模板双向导入导出、多级 WBS 联动、拖拽式甘特排期、中国法定节假日工作日历推算与内置风险规则预警。
              </p>

              {/* Interactive PMO Calendar & Risk Engine Preview powered by liquid-glass Switch */}
              <div className="mb-5 rounded-2xl border border-[var(--border)] bg-[var(--stage)] p-4">
                <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
                  <Switch
                    size="sm"
                    theme={controlTheme}
                    color={switchColor}
                    checked={skipCnHolidays}
                    onChange={(next) => {
                      window.__aeAudio?.play('toggle');
                      setSkipCnHolidays(next);
                    }}
                    label="中国法定节假日顺延"
                  />
                  <Switch
                    size="sm"
                    theme={controlTheme}
                    color={switchColor}
                    checked={highlightRisk}
                    onChange={(next) => {
                      window.__aeAudio?.play('toggle');
                      setHighlightRisk(next);
                    }}
                    label="关键路径风险预警"
                  />
                </div>

                <div className="grid grid-cols-3 divide-x divide-[var(--border)] overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)]">
                  <div className="px-3 py-2">
                    <div className="font-mono text-[10.5px] text-[var(--faint)]">上线里程碑</div>
                    <div className="mt-0.5 font-mono text-[13px] font-semibold text-[var(--foreground)]">
                      {skipCnHolidays ? '10-16 (顺延+5d)' : '10-09 (自然日)'}
                    </div>
                  </div>
                  <div className="px-3 py-2">
                    <div className="font-mono text-[10.5px] text-[var(--faint)]">风险扫描</div>
                    <div className="mt-0.5 font-mono text-[13px] font-semibold text-[var(--foreground)]">
                      {highlightRisk ? '2 项前置阻塞' : '已静默'}
                    </div>
                  </div>
                  <div className="px-3 py-2">
                    <div className="font-mono text-[10.5px] text-[var(--faint)]">数据驻留</div>
                    <div className="mt-0.5 font-mono text-[13px] font-semibold text-[var(--foreground)]">
                      100% 浏览器本地
                    </div>
                  </div>
                </div>
                <p className="mt-2.5 mb-0 text-[12.5px] leading-relaxed text-[var(--muted-foreground)]">
                  开源仓库 <code className="rounded border border-[var(--border)] bg-[var(--surface)] px-1.5 py-0.5 font-mono text-[11.5px] text-[var(--foreground)]">kkkyi7/pmo-offline</code>，支持直接拖入本地 <code className="font-mono text-[11.5px]">.xlsx</code> 排期表离线解析。
                </p>
              </div>

              <div className="mt-auto flex flex-wrap items-center gap-3 border-t border-[var(--border)] pt-4">
                <GlassButton
                  asChild
                  size="md"
                  material="tinted"
                  icon={<ArrowRight />}
                  className="bg-[#0b0b0c] text-white dark:bg-[#f4f4f5] dark:text-[#08090a]"
                >
                  <a href="/demos/pmo-viewer/">打开 PMO 工作台</a>
                </GlassButton>
                <GlassButton asChild size="md" material="clear" icon={<ArrowUpRight />}>
                  <a href="https://github.com/kkkyi7/pmo-offline" target="_blank" rel="noopener noreferrer">
                    GitHub 源码
                  </a>
                </GlassButton>
              </div>
            </div>
          </article>
        </div>
      </div>

      {/* Band 02: Desktop & Content Pipeline Engineering Instruments */}
      <div className="border-t border-[var(--rail)] pt-10">
        <div className="mb-6 flex flex-wrap items-baseline justify-between gap-4">
          <h2 className="m-0 font-display text-[22px] font-normal tracking-[-0.015em] text-[var(--foreground)]">
            桌面原生与内容工程架构
          </h2>
          <span className="font-mono text-[11.5px] tracking-[0.06em] text-[var(--faint)]">
            02 / 端侧音频推理与分镜自动化
          </span>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Card 3: LiveSub Desktop Real-Time Subtitle Architecture */}
          <article className="flex flex-col overflow-hidden rounded-[24px] border border-[var(--border)] bg-[var(--surface)] p-6 transition-[border-color] hover:border-[var(--border-strong)]">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2 font-mono text-[11.5px]">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--muted)] px-2.5 py-0.5 font-medium text-[var(--foreground)]">
                <Cpu className="size-3.5" />
                桌面原生架构
              </span>
              <span className="text-[var(--faint)]">Windows 11 · Process Loopback</span>
            </div>

            <h3 className="m-0 font-display text-[22px] leading-snug font-normal tracking-[-0.015em] text-[var(--foreground)]">
              LiveSub 桌面实时悬浮字幕架构
            </h3>
            <p className="mt-2.5 mb-4 text-[14px] leading-[1.7] text-[var(--muted-foreground)]">
              面向外语公开课、海外技术会议与播客的 Windows 11 原生悬浮字幕流水线：零虚拟声卡驱动，按进程 PID 精准抓音，本地运行 <code className="rounded border border-[var(--border)] bg-[var(--muted)] px-1.5 py-0.5 font-mono text-[11.5px] text-[var(--foreground)]">sherpa-onnx</code> + <code className="rounded border border-[var(--border)] bg-[var(--muted)] px-1.5 py-0.5 font-mono text-[11.5px] text-[var(--foreground)]">Silero VAD</code>，串联语境大模型并通过 Win32 鼠标穿透悬浮条呈现。
            </p>

            {/* Live Simulated Win11 Overlay using dark-tinted GlassCard + Switch + RangeSlider */}
            <div
              data-theme="dark"
              className="dark mb-4 overflow-hidden rounded-2xl border border-[var(--border)] bg-[#0c0d10] p-4 text-white"
            >
              <div className="mb-2.5 flex items-center justify-between font-mono text-[10.5px] text-white/60">
                <span>PID: 18420 · chrome.exe (技术会议音频流)</span>
                <span>{clickThrough ? 'WS_EX_TRANSPARENT · 鼠标穿透已锁定' : '悬浮窗可拖拽定位'}</span>
              </div>
              <GlassCard
                tint={0.58}
                blur={6}
                optics={{
                  tintColor: '#1b1d22',
                  borderColor: '#ffffff',
                  borderAlpha: 0.28,
                }}
                className={`rounded-2xl !bg-[#1b1d22]/75 px-4 py-3 !text-white ${
                  clickThrough ? 'ring-1 ring-white/20' : 'ring-1 ring-white/40'
                }`}
              >
                <div
                  className="leading-snug font-medium text-white"
                  style={{ fontSize: `${subFontSize}px` }}
                >
                  “In finite-capacity scheduling, sequence-dependent setup times directly govern bottleneck throughput.”
                </div>
                {bilingual && (
                  <div
                    className="mt-1.5 leading-snug text-white/82"
                    style={{ fontSize: `${Math.max(12, subFontSize - 1)}px` }}
                  >
                    「在有限产能排程中，序列相关的换线时间直接决定了瓶颈机台的有效产出。」
                  </div>
                )}
              </GlassCard>
            </div>

            <div className="mb-5 flex flex-col gap-3.5 rounded-2xl border border-[var(--border)] bg-[var(--stage)] p-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <Switch
                  size="sm"
                  theme={controlTheme}
                  color={switchColor}
                  checked={bilingual}
                  onChange={(next) => {
                    window.__aeAudio?.play('toggle');
                    setBilingual(next);
                  }}
                  label="中英双语同屏"
                />
                <Switch
                  size="sm"
                  theme={controlTheme}
                  color={switchColor}
                  checked={clickThrough}
                  onChange={(next) => {
                    window.__aeAudio?.play('toggle');
                    setClickThrough(next);
                  }}
                  label="Win32 鼠标穿透"
                />
              </div>
              <RangeSlider
                size="sm"
                theme={controlTheme}
                color={sliderColor}
                min={13}
                max={19}
                step={1}
                value={subFontSize}
                onChange={setSubFontSize}
                label="悬浮字幕字号 (px)"
              />
            </div>

            <div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border)] pt-4">
              <GlassPopover tempo="quick">
                <GlassPopoverTrigger className="!h-9 !px-4 !text-[13px]">
                  <SlidersHorizontal className="size-3.5" />
                  端侧管线规格
                </GlassPopoverTrigger>
                <GlassPopoverContent over="edge" side="top" className="w-80">
                  <GlassPopoverTitle>LiveSub 四级端侧流水线</GlassPopoverTitle>
                  <GlassPopoverDescription>
                    01 抓音：Win11 Process Loopback 单进程隔离采集；02 识别：Parakeet-TDT 0.6B v3 / SenseVoice-Small 本地推理；03 精翻：滑动窗口术语对齐；04 导出：实时落地双语 .srt 字幕轨。
                  </GlassPopoverDescription>
                  <GlassPopoverClose variant="quiet">收起规格</GlassPopoverClose>
                </GlassPopoverContent>
              </GlassPopover>

              <GlassButton asChild size="sm" material="clear" icon={<ArrowRight />}>
                <a href="/works/#work-livesub-translator">查看作品档案</a>
              </GlassButton>
            </div>
          </article>

          {/* Card 4: AI Cross-Source Topic Radar & Frame-Level Video Shot Breakdown */}
          <article className="flex flex-col overflow-hidden rounded-[24px] border border-[var(--border)] bg-[var(--surface)] p-6 transition-[border-color] hover:border-[var(--border-strong)]">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2 font-mono text-[11.5px]">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--muted)] px-2.5 py-0.5 font-medium text-[var(--foreground)]">
                {radarTab === 'radar' ? <Radar className="size-3.5" /> : <Film className="size-3.5" />}
                内容与影像管线
              </span>
              <span className="text-[var(--faint)]">Python 3.12 · PySceneDetect · FFmpeg</span>
            </div>

            <h3 className="m-0 font-display text-[22px] leading-snug font-normal tracking-[-0.015em] text-[var(--foreground)]">
              AI 跨源选题雷达 &amp; 帧级视频拉片工坊
            </h3>
            <p className="mt-2.5 mb-4 text-[14px] leading-[1.7] text-[var(--muted-foreground)]">
              内容调研与影像拆解双套件：选题雷达以纯 Python 3.12 标准库零第三方依赖扫描一手开源与学术信源并核验 SPDX 商用协议；视频拉片工坊自动检测物理分镜切点、测算剪辑节奏并生成带时间戳的故事板接触表。
            </p>

            {/* Interactive Dual-Suite Workbench powered by GlassTabs + RangeSlider */}
            <div className="mb-5 flex flex-1 flex-col justify-between gap-4 rounded-2xl border border-[var(--border)] bg-[var(--stage)] p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-[11px] text-[var(--faint)]">子模块切换</span>
                <GlassTabs<RadarTab>
                  aria-label="选题雷达与视频拉片模块切换"
                  size="sm"
                  value={radarTab}
                  onValueChange={(v) => {
                    window.__aeAudio?.play('tick');
                    setRadarTab(v);
                  }}
                  options={[
                    { value: 'breakdown', label: '帧级视频拉片' },
                    { value: 'radar', label: '跨源选题雷达' },
                  ]}
                />
              </div>

              {radarTab === 'breakdown' ? (
                <div className="space-y-3.5">
                  <div className="grid grid-cols-3 divide-x divide-[var(--border)] overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)]">
                    <div className="px-3 py-2">
                      <div className="font-mono text-[10.5px] text-[var(--faint)]">基准样片</div>
                      <div className="mt-0.5 font-mono text-[13px] font-semibold text-[var(--foreground)]">
                        S16 纪实短片
                      </div>
                    </div>
                    <div className="px-3 py-2">
                      <div className="font-mono text-[10.5px] text-[var(--faint)]">识别切点数</div>
                      <div className="mt-0.5 font-mono text-[13px] font-semibold text-[var(--foreground)]">
                        {shotMetrics.shots} 镜
                      </div>
                    </div>
                    <div className="px-3 py-2">
                      <div className="font-mono text-[10.5px] text-[var(--faint)]">平均镜长</div>
                      <div className="mt-0.5 font-mono text-[13px] font-semibold text-[var(--foreground)]">
                        {shotMetrics.avgSec}s / 镜
                      </div>
                    </div>
                  </div>

                  <RangeSlider
                    size="sm"
                    theme={controlTheme}
                    color={sliderColor}
                    min={18}
                    max={42}
                    step={1}
                    value={sceneThreshold}
                    onChange={setSceneThreshold}
                    label="PySceneDetect 画面切点阈值 (ContentVal)"
                  />
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-2.5 font-mono text-[11.5px]">
                  <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3 py-2.5">
                    <div className="text-[10px] text-[var(--faint)]">01 信源覆盖</div>
                    <div className="mt-0.5 font-semibold text-[var(--foreground)]">
                      GH Trending / Show HN / HF Papers
                    </div>
                  </div>
                  <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3 py-2.5">
                    <div className="text-[10px] text-[var(--faint)]">02 零依赖运行</div>
                    <div className="mt-0.5 font-semibold text-[var(--foreground)]">
                      纯 Python 3.12 标准库 urllib
                    </div>
                  </div>
                  <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3 py-2.5">
                    <div className="text-[10px] text-[var(--faint)]">03 合规门禁</div>
                    <div className="mt-0.5 font-semibold text-[var(--foreground)]">
                      SPDX 开源商用协议分级
                    </div>
                  </div>
                  <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3 py-2.5">
                    <div className="text-[10px] text-[var(--faint)]">04 交付产物</div>
                    <div className="mt-0.5 font-semibold text-[var(--foreground)]">
                      离线交互式 HTML 选题看板
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border)] pt-4">
              <div className="flex flex-wrap gap-1.5">
                <span className="tag">Python 3.12 标准库</span>
                <span className="tag">PySceneDetect</span>
                <span className="tag">FFmpeg</span>
              </div>
              <GlassButton asChild size="sm" material="clear" icon={<ArrowRight />}>
                <a href="/works/#work-director-radar-kit">查看作品档案</a>
              </GlassButton>
            </div>
          </article>
        </div>
      </div>
    </div>
  );
}
