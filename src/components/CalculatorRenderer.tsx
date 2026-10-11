import pendingEngineReasons from '../data/pendingEngineReasons.json';
import legacyClinicalHolds from '../data/legacyClinicalHolds.json';
import React, { useState, useEffect } from 'react';
import { EXPANDED_V27 } from '../calculators/expandedV27';
import { hasSpecificInterface, isReleaseCandidate } from '../data/availability';
import clinicalApprovals from '../../scripts/clinical-approvals.json';
// Individual sign-offs are mandatory; legacy 'published' catalog status is NOT evidence of validation.
const approvedClinicalRoutes=new Set((clinicalApprovals as Array<{route:string;reviewer?:string;clinicalChecked?:boolean;licenseChecked?:boolean;editorialChecked?:boolean}>).filter(a=>a.reviewer?.trim()&&a.clinicalChecked===true&&a.licenseChecked===true&&a.editorialChecked===true).map(a=>a.route));
import { ExpandedV27Calculator } from './calculators/ExpandedV27Calculator';
import { useParams, useNavigate, Link, useLocation } from 'react-router-dom';
import { MedicalTool } from '../types';
import { TOOLS_REGISTRY, getToolBySlug } from '../data/toolsRegistry';
import { SPECIALTY_CATEGORIES } from '../data/categories';
import { BMICalculator, BSACalculator, IBWCalculator, BMRandTDEECalculator, WaistToHipCalculator } from './calculators/GeneralCalculators';
import { CHA2DS2VAScCalculator, HASBLEDCalculator, QTcCalculator, MAPCalculator, ShockIndexCalculator } from './calculators/CardiologyCalculators';
import { CKDEPICalculator, CockcroftGaultCalculator, FENaCalculator, SchwartzPediatricCalculator, FEUreaCalculator, FreeWaterDeficitCalculator } from './calculators/RenalCalculators';
import { RenalAdditionalCalculator } from './calculators/RenalAdditionalCalculators';
import { DiuresisCalculator, FluidBalanceCalculator } from './calculators/FluidCalculators';
import { 
  CorrectedSodiumGlucoseCalculator, 
  AnionGapCalculator, 
  SerumOsmolalityCalculator, 
  CorrectedCalciumCalculator, 
  MentzerIndexCalculator, 
  GanzoniIronCalculator, 
  ANCCalculator 
} from './calculators/HematologyCalculators';
import { AaGradientCalculator, ROXIndexCalculator, TidalVolumePBWCalculator } from './calculators/PulmonologyCalculators';
import { GasometryAnalyzerView } from './calculators/GasometryAnalyzerView';
import { LabConvertersView } from './calculators/LabConvertersView';
import { Diagnostic2x2Calculator, SampleSizeCalculator } from './calculators/StatisticsCalculators';
import { StudentsCenterView } from './calculators/StudentsCenterView';
import { 
  CURB65Calculator, 
  GCSCalculator, 
  QSOFACalculator, 
  WellsPECalculator,
  ABCD2Calculator,
  SIRSCalculator,
  SOFACalculator,
  WellsDVTCalculator
} from './calculators/ClinicalScoresCalculators';
import { 
  ChildPughCalculator, 
  MELDNaCalculator, 
  PHQ9Calculator, 
  GestationalAgeCalculator, 
  CorticosteroidConverterView,
  FIB4Calculator,
  GlasgowBlatchfordCalculator,
  AlvaradoCalculator,
  RCRICalculator,
  STOPBANGCalculator,
  GAD7Calculator,
  ApgarCalculator,
  SilvermanAndersenCalculator,
  PediatricDosingCalculator,
  BishopScoreCalculator,
  DoseByWeightCalculator,
  IVInfusionRateCalculator
} from './calculators/SpecialtyCalculatorsExtended';
import {
  TimiStemiCalculator,
  TimiNstemiCalculator,
  GraceScoreCalculator,
  AscvdRiskCalculator,
  HeartScoreCalculator,
  NyhaClassificationTool,
  AccAhaStagesTool,
  SgarbossaCalculator,
  PesiCalculator,
  SpesiCalculator,
  PercRuleTool,
  DaptScoreCalculator,
} from './calculators/CardiologyBatch1Calculators';
import {
  Score2Calculator,
  Score2OpCalculator,
  FraminghamCalculator,
  HeartPathwayTool,
  EdacsCalculator,
  MaggicScoreCalculator,
  H2fpefCalculator,
  HfaPeffTool,
  DukeTreadmillCalculator,
  DiamondForresterCalculator,
  DasiCalculator,
  SmithSgarbossaCalculator,
  GenevaScoreCalculator,
} from './calculators/CardiologyBatch1CalculatorsExtended';
import {
  PreciseDaptCalculator,
  ArcHbrCalculator,
  CrusadeBleedingCalculator,
  AtriaStrokeCalculator,
  AtriaBleedingCalculator,
  OrbitBleedingCalculator,
  MehranScoreCalculator,
  ModifiedDukeCalculator,
  JonesCriteriaCalculator,
  EuroScore2Calculator,
  BogossianQtcCalculator,
  SvriCalculator,
  FickCardiacOutputCalculator
} from './calculators/CardiologyBatch2Calculators';
import {
  GorlinAorticAreaCalculator,
  ContinuityEquationCalculator,
  ForresterCalculator,
  PapsBernoulliCalculator,
  HcmRiskScdCalculator,
  Cha2ds2VaCalculator,
  LvhEcgCalculator,
  TeiIndexCalculator,
  FractionalShorteningCalculator,
  TeichholzCalculator,
  CardiacKDeficitCalculator,
  BrugadaAlgorithmCalculator
} from './calculators/CardiologyBatch2CalculatorsExtended';
import {
  VereckeiCalculator,
  PegueroLoPrestiCalculator,
  ModifiedShockIndexCalculator,
  Mdrd4Calculator,
  CkdEpi2012CystatinCCalculator,
  CkdEpi2021CombinedCalculator,
  FasEgfrCalculator,
  MayoQuadraticCalculator,
  KineticEgfrCalculator,
  KdigoAkiCalculator,
  RifleCalculator,
  AkinCalculator,
  Kfre4Calculator
} from './calculators/NephroBatch3Calculators';
import {
  Kfre8Calculator,
  FeuaCalculator,
  FemgCalculator,
  Fepo4Calculator,
  FekCalculator,
  TtkgCalculator,
  CaPProductCalculator,
  AdrogueMadiasCalculator,
  EdelmanCalculator,
  TotalSodiumDeficitCalculator,
  HypertonicSalineCalculator,
  TotalBodyKDeficitCalculator
} from './calculators/NephroBatch3CalculatorsExtended';
import {
  RenalFailureIndexCalculator,
  UrineOsmolalGapCalculator,
  UpCreatinineCalculator,
  UpUreaCalculator,
  CccrCalculator,
  IpssCalculator,
  StoneScoreCalculator,
  ArrCalculator,
  ElectrolyteFreeWaterClearanceCalculator,
  UrrCalculator,
  DaugirdasKtvCalculator,
  Clearance24hCalculator,
  FeLiCalculator
} from './calculators/Batch4NephroCalculators';
import {
  RenalFunctionalReserveCalculator,
  KdigoHeatMapCalculator,
  TsatinCkdCalculator,
  CockcroftGaultAdjustedCalculator,
  UrineOsmolalityBreakdownCalculator,
  RtaType2BicarbonateCalculator,
  SpotCalciumCreatinineCalculator,
  PsiPortScoreCalculator,
  SmartCopCalculator,
  AtsIdsaPneumoniaCalculator,
  BodeIndexCalculator,
  BodexIndexCalculator
} from './calculators/Batch4PneumoCalculators';
import {
  MmrcDyspneaCalculator,
  CatScoreCalculator,
  GoldClassificationCalculator,
  PefPercentCalculator,
  LightsCriteriaCalculator,
  PleuralAlbuminGradientCalculator,
  HorowitzIndexCalculator,
  RiceIndexCalculator,
  OxygenationIndexCalculator,
  OsiIndexCalculator,
  BerlinArdsCalculator,
  DrivingPressureCalculator,
  StaticComplianceCalculator
} from './calculators/Batch5PneumoCalculators';
import {
  DynamicComplianceCalculator,
  AirwayResistanceCalculator,
  RsbiCalculator,
  VentilationVolumesCalculator,
  DeadSpaceFractionCalculator,
  AlveolarGasCalculator,
  EpworthCalculator,
  CpisCalculator,
  MurrayScoreCalculator,
  HacorScoreCalculator,
  Spo2ToPao2ConverterCalculator,
  Cao2Do2Calculator
} from './calculators/Batch5VentilatorCalculators';
import {
  Ero2Calculator,
  QsQtCalculator,
  RrAdjustmentCalculator,
  MechanicalPowerCalculator,
  StopBangCalculator,
  AlveolarPermeabilityCalculator,
  TimeConstantCalculator,
  AutoPeepCalculator,
  DlcoCorrectionCalculator,
  TranspulmonaryCalculator,
  P01Calculator,
  MahlerBdiCalculator
} from './calculators/Batch6PulmonaryCalculators';
import {
  ApacheIICalculator,
  ApacheIVCalculator,
  SapsIICalculator,
  Saps3Calculator,
  IssCalculator,
  RtsCalculator,
  TrissCalculator,
  GapScoreCalculator,
  BigScoreCalculator,
  SipaCalculator,
  NexusCSpineCalculator,
  CanadianCSpineCalculator,
  CanadianCtHeadCalculator
} from './calculators/Batch6TraumaCalculators';
import {
  NewOrleansRuleCalculator,
  PecarnCalculator,
  RumackMatthewCalculator,
  BrookeBurnCalculator,
  AlvaradoCalculator as AlvaradoBatch7Calculator
} from './calculators/Batch7EmergencyCalculators';
import {
  RsiCalculator,
  NihssCalculator,
  IchScoreCalculator
} from './calculators/Batch8NeurologyCalculators';
import {
  CppCalculator,
  Aims65Calculator,
  BisapCalculator
} from './calculators/Batch9GastroCalculators';
import {
  ForrestCalculator,
  BristolStoolCalculator,
  Meld3Calculator
} from './calculators/Batch10HepatologyCalculators';
import {
  BavenoVIICalculator,
  MaddreyCalculator,
  GasaCalculator,
  WestHavenCalculator,
  Fib4Calculator,
  MilanCalculator,
  VancomycinAucCalculator,
  LrinecCalculator
} from './calculators/Batch11InfectiousHepatologyCalculators';
import {
  CdiffSeverityCalculator,
  Crb65Calculator,
  KocherCalculator,
  DosingWeightCalculator,
  CsfGlucoseCalculator,
  Hour1BundleCalculator
} from './calculators/Batch12SepsisInfectiousCalculators';
import {
  FourTsCalculator,
  PaduaCalculator,
  TsatCalculator,
  RpiCalculator
} from './calculators/Batch13HematologyThrombosisCalculators';
import {
  PlasmicCalculator,
  EagCalculator,
  HomaIrCalculator,
  BwpsCalculator
} from './calculators/Batch14EndocrineMyelomaCalculators';
import {
  PayneCalciumCalculator,
  FindriscCalculator,
  HollidaySegarCalculator
} from './calculators/Batch15EndocrineMetabolismCalculators';
import {
  GoldmanCdsCalculator,
  PramCalculator,
  PediatricEttCalculator,
  PalsEnergyCalculator,
  TargetHeightCalculator
} from './calculators/Batch16PediatricsEmergencyCalculators';
import {
  PediatricHypernatremicWaterDeficitCalculator,
  PewsCalculator,
  PediatricAntipyreticsCalculator,
  HadlockEfwCalculator,
  AcogPreeclampsiaCalculator
} from './calculators/Batch17PediatricsObstetricsCalculators';
import {
  MrsCalculator,
  HcgKineticsCalculator,
  AsaClassificationTool,
  SurgicalApgarCalculator
} from './calculators/Batch18GynecologySurgeryCalculators';
import { Bookmark, Share2, Printer, Info, BookOpen, Check, ExternalLink, Sparkles, Stethoscope, ArrowLeft } from 'lucide-react';

interface CalculatorRendererProps {
  overrideSlug?: string;
}

export const CalculatorRenderer: React.FC<CalculatorRendererProps> = ({ overrideSlug }) => {
  const { slug: routeSlug } = useParams<{ slug?: string; category?: string }>();
  const location = useLocation();
  const navigate = useNavigate();
  const [copied, setCopied] = useState(false);
  const [bookmarked, setBookmarked] = useState(false);

  // Guarantee that when a tool is rendered, the screen is at the top of the tool
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    if (document.documentElement) document.documentElement.scrollTop = 0;
    if (document.body) document.body.scrollTop = 0;
  }, [overrideSlug, routeSlug, location.pathname]);

  // Robust multi-step candidate resolution to ensure every valid tool opens
  const pathTerminal = location.pathname.split('/').filter(Boolean).pop();
  const cleanPath = location.pathname.replace(/^\//, '').replace(/\/$/, '');
  const candidateKeys = [
    overrideSlug,
    routeSlug,
    location.pathname,
    pathTerminal,
    cleanPath
  ].filter((k): k is string => Boolean(k));

  let tool: MedicalTool | undefined = undefined;
  for (const candidate of candidateKeys) {
    tool = getToolBySlug(candidate);
    if (tool) break;
  }

  if (!tool) {
    return (
      <div id="comienzo-calculadora" className="bg-slate-900 border border-slate-800 rounded-3xl p-10 text-center space-y-4 my-8">
        <h2 className="text-2xl font-bold text-white">Herramienta Clínica no encontrada</h2>
        <p className="text-slate-400 text-sm max-w-md mx-auto">
          No se encontró ninguna calculadora médica con el identificador o enlace proporcionado.
        </p>
        <button
          onClick={() => {
            window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
            navigate('/');
          }}
          className="px-5 py-2.5 bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold rounded-xl text-xs sm:text-sm cursor-pointer shadow-lg"
        >
          Volver al catálogo de herramientas
        </button>
      </div>
    );
  }

  const isClinicallyApproved=approvedClinicalRoutes.has(`/calculadoras/${tool.slug}`) && isReleaseCandidate(tool.slug);
  const category = SPECIALTY_CATEGORIES.find(c => c.id === tool.category) || SPECIALTY_CATEGORIES[0];

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handlePrint = () => {
    window.print();
  };

  // Dynamic component mapping by componentId or tool slug
  const renderInteractiveComponent = () => {
    const cid = tool.componentId || '';
    const tslug = tool.slug;
    // Fail closed for legacy models whose implementation demonstrably does not
    // reproduce the published algorithm. Keep the catalog entry, not the risk estimate.
    const hold = (legacyClinicalHolds as Record<string, {reason:string;action:string;reference:string}>)[tslug];
    if (hold) return (
      <section role="status" aria-label="Calculadora suspendida por auditoría clínica" className="bg-slate-900 border border-amber-700/60 rounded-2xl p-6 space-y-4">
        <h2 className="font-bold text-lg text-amber-200">Cálculo suspendido — motor pendiente de corrección</h2>
        <p className="text-sm text-slate-200">La auditoría del código identificó que este motor no reproduce el modelo clínico publicado. No se muestran cálculos, clasificaciones de riesgo ni recomendaciones derivadas de ese motor.</p>
        <p className="text-sm text-slate-300"><strong>Hallazgo:</strong> {hold.reason}</p>
        <p className="text-sm text-slate-300"><strong>Corrección requerida:</strong> {hold.action}</p>
        <a className="underline text-teal-300 text-sm break-all" href={hold.reference} target="_blank" rel="noopener noreferrer">Referencia científica del modelo</a>
        <p className="text-xs text-amber-100">No utilizar esta herramienta para decisiones médicas.</p>
      </section>
    );

    // General & Anthropometry
    if (cid === 'imc-calculator' || tslug === 'imc' || cid === 'BMICalculator') return <BMICalculator />;
    if (cid === 'bsa-calculator' || tslug === 'superficie-corporal-bsa' || cid === 'BSACalculator') return <BSACalculator />;
    if (cid === 'ideal-weight-calculator' || tslug === 'peso-ideal' || cid === 'IBWCalculator') return <IBWCalculator />;
    if (cid === 'bmr-calculator' || tslug === 'gasto-energetico-basal' || cid === 'BMRandTDEECalculator') return <BMRandTDEECalculator />;
    if (cid === 'waist-hip-calculator' || tslug === 'indice-cintura-cadera' || cid === 'WaistToHipCalculator') return <WaistToHipCalculator />;

    // Cardiology
    if (cid === 'cha2ds2-vasc-calculator' || tslug === 'cha2ds2-vasc' || cid === 'CHA2DS2VAScCalculator') return <CHA2DS2VAScCalculator />;
    if (cid === 'has-bled-calculator' || tslug === 'has-bled' || cid === 'HASBLEDCalculator') return <HASBLEDCalculator />;
    if (cid === 'qtc-calculator' || tslug === 'qt-corregido' || cid === 'QTcCalculator') return <QTcCalculator />;
    if (cid === 'map-calculator' || tslug === 'presion-arterial-media' || tslug === 'presion-arterial-media-pam' || cid === 'MAPCalculator') return <MAPCalculator />;
    if (cid === 'shock-index-calculator' || tslug === 'shock-index' || cid === 'ShockIndexCalculator') return <ShockIndexCalculator />;

    // Batch 1: Cardiology Tools (373 - 397)
    if (cid === 'score-timi-stemi' || tslug === 'score-timi-stemi' || tool.id === 'tool-amt-373') return <TimiStemiCalculator />;
    if (cid === 'score-timi-nstemi' || tslug === 'score-timi-nstemi' || tool.id === 'tool-amt-374') return <TimiNstemiCalculator />;
    if (cid === 'score-grace-2-coronario' || tslug === 'score-grace-2-coronario' || tool.id === 'tool-amt-375') return <GraceScoreCalculator />;
    if (cid === 'riesgo-ascvd-10-anos' || tslug === 'riesgo-ascvd-10-anos' || tool.id === 'tool-amt-376') return <AscvdRiskCalculator />;
    if (cid === 'score2-riesgo-cardiovascular' || tslug === 'score2-riesgo-cardiovascular' || tool.id === 'tool-amt-377') return <Score2Calculator />;
    if (cid === 'score2-op-adultos-mayores' || tslug === 'score2-op-adultos-mayores' || tool.id === 'tool-amt-378') return <Score2OpCalculator />;
    if (cid === 'riesgo-framingham-coronario' || tslug === 'riesgo-framingham-coronario' || tool.id === 'tool-amt-379') return <FraminghamCalculator />;
    if (cid === 'heart-score-dolor-toracico' || tslug === 'heart-score-dolor-toracico' || tool.id === 'tool-amt-380') return <HeartScoreCalculator />;
    if (cid === 'heart-pathway-urgencias' || tslug === 'heart-pathway-urgencias' || tool.id === 'tool-amt-381') return <HeartPathwayTool />;
    if (cid === 'score-edacs-dolor-toracico' || tslug === 'score-edacs-dolor-toracico' || tool.id === 'tool-amt-382') return <EdacsCalculator />;
    if (cid === 'clasificacion-funcional-nyha' || tslug === 'clasificacion-funcional-nyha' || tool.id === 'tool-amt-383') return <NyhaClassificationTool />;
    if (cid === 'estadios-insuficiencia-cardiaca-acc-aha' || tslug === 'estadios-insuficiencia-cardiaca-acc-aha' || tool.id === 'tool-amt-384') return <AccAhaStagesTool />;
    if (cid === 'score-maggic-insuficiencia-cardiaca' || tslug === 'score-maggic-insuficiencia-cardiaca' || tool.id === 'tool-amt-385') return <MaggicScoreCalculator />;
    if (cid === 'h2fpef-score-hfpef' || tslug === 'h2fpef-score-hfpef' || tool.id === 'tool-amt-386') return <H2fpefCalculator />;
    if (cid === 'hfa-peff-algoritmo-hfpef' || tslug === 'hfa-peff-algoritmo-hfpef' || tool.id === 'tool-amt-387') return <HfaPeffTool />;
    if (cid === 'duke-treadmill-score' || tslug === 'duke-treadmill-score' || tool.id === 'tool-amt-388') return <DukeTreadmillCalculator />;
    if (cid === 'probabilidad-diamond-forrester' || tslug === 'probabilidad-diamond-forrester' || tool.id === 'tool-amt-389') return <DiamondForresterCalculator />;
    if (cid === 'dasi-duke-activity-status' || tslug === 'dasi-duke-activity-status' || tool.id === 'tool-amt-390') return <DasiCalculator />;
    if (cid === 'criterios-sgarbossa-bcri' || tslug === 'criterios-sgarbossa-bcri' || tool.id === 'tool-amt-391') return <SgarbossaCalculator />;
    if (cid === 'sgarbossa-smith-modificado' || tslug === 'sgarbossa-smith-modificado' || tool.id === 'tool-amt-392') return <SmithSgarbossaCalculator />;
    if (cid === 'pesi-embolismo-pulmonar' || tslug === 'pesi-embolismo-pulmonar' || tool.id === 'tool-amt-393') return <PesiCalculator />;
    if (cid === 'spesi-simplificado-tep' || tslug === 'spesi-simplificado-tep' || tool.id === 'tool-amt-394') return <SpesiCalculator />;
    if (cid === 'escala-ginebra-revisada-tep' || tslug === 'escala-ginebra-revisada-tep' || tool.id === 'tool-amt-395') return <GenevaScoreCalculator />;
    if (cid === 'regla-perc-exclusion-tep' || tslug === 'regla-perc-exclusion-tep' || tool.id === 'tool-amt-396') return <PercRuleTool />;
    if (cid === 'dapt-score-antiagregacion-dual' || tslug === 'dapt-score-antiagregacion-dual' || tool.id === 'tool-amt-397') return <DaptScoreCalculator />;

    // Batch 2: Advanced Cardiology (Tools 398 - 422)
    if (cid === 'precise-dapt-score-sangrado' || tslug === 'precise-dapt-score-sangrado' || tool.id === 'tool-amt-398') return <PreciseDaptCalculator />;
    if (cid === 'arc-hbr-alto-riesgo-sangrado' || tslug === 'arc-hbr-alto-riesgo-sangrado' || tool.id === 'tool-amt-399') return <ArcHbrCalculator />;
    if (cid === 'score-crusade-sangrado-nstemi' || tslug === 'score-crusade-sangrado-nstemi' || tool.id === 'tool-amt-400') return <CrusadeBleedingCalculator />;
    if (cid === 'score-atria-acv-fa' || tslug === 'score-atria-acv-fa' || tool.id === 'tool-amt-401') return <AtriaStrokeCalculator />;
    if (cid === 'score-atria-sangrado' || tslug === 'score-atria-sangrado' || tool.id === 'tool-amt-402') return <AtriaBleedingCalculator />;
    if (cid === 'score-orbit-sangrado' || tslug === 'score-orbit-sangrado' || tool.id === 'tool-amt-403') return <OrbitBleedingCalculator />;
    if (cid === 'score-mehran-nefropatia-contraste' || tslug === 'score-mehran-nefropatia-contraste' || tool.id === 'tool-amt-404') return <MehranScoreCalculator />;
    if (cid === 'criterios-duke-endocarditis' || tslug === 'criterios-duke-endocarditis' || tool.id === 'tool-amt-405') return <ModifiedDukeCalculator />;
    if (cid === 'criterios-jones-fiebre-reumatica' || tslug === 'criterios-jones-fiebre-reumatica' || tool.id === 'tool-amt-406') return <JonesCriteriaCalculator />;
    if (cid === 'euroscore-ii-cirugia-cardiaca' || tslug === 'euroscore-ii-cirugia-cardiaca' || tool.id === 'tool-amt-407') return <EuroScore2Calculator />;
    if (cid === 'qtc-corregido-bloqueo-rama-izquierda' || tslug === 'qtc-corregido-bloqueo-rama-izquierda' || tool.id === 'tool-amt-408') return <BogossianQtcCalculator />;
    if (cid === 'indice-resistencia-vascular-sistemica-svri' || tslug === 'indice-resistencia-vascular-sistemica-svri' || tool.id === 'tool-amt-409') return <SvriCalculator />;
    if (cid === 'gasto-cardiaco-principio-fick' || tslug === 'gasto-cardiaco-principio-fick' || tool.id === 'tool-amt-410') return <FickCardiacOutputCalculator />;
    if (cid === 'area-valvular-aortica-gorlin' || tslug === 'area-valvular-aortica-gorlin' || tool.id === 'tool-amt-411') return <GorlinAorticAreaCalculator />;
    if (cid === 'area-aortica-ecuacion-continuidad' || tslug === 'area-aortica-ecuacion-continuidad' || tool.id === 'tool-amt-412') return <ContinuityEquationCalculator />;
    if (cid === 'clasificacion-forrester-iam' || tslug === 'clasificacion-forrester-iam' || tool.id === 'tool-amt-413') return <ForresterCalculator />;
    if (cid === 'presion-arterial-pulmonar-sistolica-paps' || tslug === 'presion-arterial-pulmonar-sistolica-paps' || tool.id === 'tool-amt-414') return <PapsBernoulliCalculator />;
    if (cid === 'riesgo-muerte-subita-mch-esc' || tslug === 'riesgo-muerte-subita-mch-esc' || tool.id === 'tool-amt-415') return <HcmRiskScdCalculator />;
    if (cid === 'score-cha2ds2-va-esc-2024' || tslug === 'score-cha2ds2-va-esc-2024' || tool.id === 'tool-amt-416') return <Cha2ds2VaCalculator />;
    if (cid === 'hipertrofia-ventricular-izquierda-ecg' || tslug === 'hipertrofia-ventricular-izquierda-ecg' || tool.id === 'tool-amt-417') return <LvhEcgCalculator />;
    if (cid === 'indice-tei-rendimiento-miocardico' || tslug === 'indice-tei-rendimiento-miocardico' || tool.id === 'tool-amt-418') return <TeiIndexCalculator />;
    if (cid === 'fraccion-acortamiento-ventriculo-izquierdo' || tslug === 'fraccion-acortamiento-ventriculo-izquierdo' || tool.id === 'tool-amt-419') return <FractionalShorteningCalculator />;
    if (cid === 'fevi-metodo-teichholz' || tslug === 'fevi-metodo-teichholz' || tool.id === 'tool-amt-420') return <TeichholzCalculator />;
    if (cid === 'deficit-potasio-cardiaco' || tslug === 'deficit-potasio-cardiaco' || tool.id === 'tool-amt-421') return <CardiacKDeficitCalculator />;
    if (cid === 'algoritmo-brugada-tv' || tslug === 'algoritmo-brugada-tv' || tool.id === 'tool-amt-422') return <BrugadaAlgorithmCalculator />;

    // Batch 3: Advanced Nephrology, Electrolytes & Acid-Base (Tools 423 - 447)
    if (cid === 'algoritmo-vereckei-avr' || tslug === 'algoritmo-vereckei-avr' || tool.id === 'tool-amt-423') return <VereckeiCalculator />;
    if (cid === 'criterios-peguero-lo-presti-hvi' || tslug === 'criterios-peguero-lo-presti-hvi' || tool.id === 'tool-amt-424') return <PegueroLoPrestiCalculator />;
    if (cid === 'indice-choque-modificado-msi' || tslug === 'indice-choque-modificado-msi' || tool.id === 'tool-amt-425') return <ModifiedShockIndexCalculator />;
    if (cid === 'tfg-mdrd4-idms' || tslug === 'tfg-mdrd4-idms' || tool.id === 'tool-amt-426') return <Mdrd4Calculator />;
    if (cid === 'tfg-ckd-epi-2012-cistatina-c' || tslug === 'tfg-ckd-epi-2012-cistatina-c' || tool.id === 'tool-amt-427') return <CkdEpi2012CystatinCCalculator />;
    if (cid === 'tfg-ckd-epi-2021-creatinina-cistatina-c' || tslug === 'tfg-ckd-epi-2021-creatinina-cistatina-c' || tool.id === 'tool-amt-428') return <CkdEpi2021CombinedCalculator />;
    if (cid === 'tfg-fas-full-age-spectrum' || tslug === 'tfg-fas-full-age-spectrum' || tool.id === 'tool-amt-429') return <FasEgfrCalculator />;
    if (cid === 'tfg-clinica-mayo-cuadratica' || tslug === 'tfg-clinica-mayo-cuadratica' || tool.id === 'tool-amt-430') return <MayoQuadraticCalculator />;
    if (cid === 'tfg-cinetica-ira' || tslug === 'tfg-cinetica-ira' || tool.id === 'tool-amt-431') return <KineticEgfrCalculator />;
    if (cid === 'criterios-kdigo-ira' || tslug === 'criterios-kdigo-ira' || tool.id === 'tool-amt-432') return <KdigoAkiCalculator />;
    if (cid === 'criterios-rifle-lesion-renal' || tslug === 'criterios-rifle-lesion-renal' || tool.id === 'tool-amt-433') return <RifleCalculator />;
    if (cid === 'criterios-akin-injuria-renal' || tslug === 'criterios-akin-injuria-renal' || tool.id === 'tool-amt-434') return <AkinCalculator />;
    if (cid === 'ecuacion-kfre-4-variables' || tslug === 'ecuacion-kfre-4-variables' || tool.id === 'tool-amt-435') return <Kfre4Calculator />;
    if (cid === 'ecuacion-kfre-8-variables' || tslug === 'ecuacion-kfre-8-variables' || tool.id === 'tool-amt-436') return <Kfre8Calculator />;
    if (cid === 'fraccion-excretada-acido-urico' || tslug === 'fraccion-excretada-acido-urico' || tool.id === 'tool-amt-437') return <FeuaCalculator />;
    if (cid === 'fraccion-excretada-magnesio' || tslug === 'fraccion-excretada-magnesio' || tool.id === 'tool-amt-438') return <FemgCalculator />;
    if (cid === 'fraccion-excretada-fosforo' || tslug === 'fraccion-excretada-fosforo' || tool.id === 'tool-amt-439') return <Fepo4Calculator />;
    if (cid === 'fraccion-excretada-potasio' || tslug === 'fraccion-excretada-potasio' || tool.id === 'tool-amt-440') return <FekCalculator />;
    if (cid === 'gradiente-transtubular-potasio' || tslug === 'gradiente-transtubular-potasio' || tool.id === 'tool-amt-441') return <TtkgCalculator />;
    if (cid === 'producto-calcio-fosforo' || tslug === 'producto-calcio-fosforo' || tool.id === 'tool-amt-442') return <CaPProductCalculator />;
    if (cid === 'formula-adrogue-madias' || tslug === 'formula-adrogue-madias' || tool.id === 'tool-amt-443') return <AdrogueMadiasCalculator />;
    if (cid === 'ecuacion-edelman-sodio' || tslug === 'ecuacion-edelman-sodio' || tool.id === 'tool-amt-444') return <EdelmanCalculator />;
    if (cid === 'deficit-total-sodio' || tslug === 'deficit-total-sodio' || tool.id === 'tool-amt-445') return <TotalSodiumDeficitCalculator />;
    if (cid === 'ritmo-salina-hipertonica-3' || tslug === 'ritmo-salina-hipertonica-3' || tool.id === 'tool-amt-446') return <HypertonicSalineCalculator />;
    if (cid === 'deficit-potasio-corporal' || tslug === 'deficit-potasio-corporal' || tool.id === 'tool-amt-447') return <TotalBodyKDeficitCalculator />;

    // Batch 4: Advanced Nephrology & Pulmonary Risk (Tools 448 - 472)
    if (cid === 'indice-falla-renal-rfi' || tslug === 'indice-falla-renal-rfi' || tool.id === 'tool-amt-448') return <RenalFailureIndexCalculator />;
    if (cid === 'brecha-osmolal-urinaria' || tslug === 'brecha-osmolal-urinaria' || tool.id === 'tool-amt-449') return <UrineOsmolalGapCalculator />;
    if (cid === 'cociente-creatinina-orina-plasma' || tslug === 'cociente-creatinina-orina-plasma' || tool.id === 'tool-amt-450') return <UpCreatinineCalculator />;
    if (cid === 'cociente-urea-orina-plasma' || tslug === 'cociente-urea-orina-plasma' || tool.id === 'tool-amt-451') return <UpUreaCalculator />;
    if (cid === 'cccr-aclaramiento-calcio-creatinina' || tslug === 'cccr-aclaramiento-calcio-creatinina' || tool.id === 'tool-amt-452') return <CccrCalculator />;
    if (cid === 'score-ipss-prostata' || tslug === 'score-ipss-prostata' || tool.id === 'tool-amt-453') return <IpssCalculator />;
    if (cid === 'score-stone-colico-renal' || tslug === 'score-stone-colico-renal' || tool.id === 'tool-amt-454') return <StoneScoreCalculator />;
    if (cid === 'cociente-aldosterona-renina-arr' || tslug === 'cociente-aldosterona-renina-arr' || tool.id === 'tool-amt-455') return <ArrCalculator />;
    if (cid === 'aclaramiento-agua-libre-electrolitos' || tslug === 'aclaramiento-agua-libre-electrolitos' || tool.id === 'tool-amt-456') return <ElectrolyteFreeWaterClearanceCalculator />;
    if (cid === 'tasa-reduccion-urea-hemodialisis-urr' || tslug === 'tasa-reduccion-urea-hemodialisis-urr' || tool.id === 'tool-amt-457') return <UrrCalculator />;
    if (cid === 'ktv-daugirdas-segunda-generacion' || tslug === 'ktv-daugirdas-segunda-generacion' || tool.id === 'tool-amt-458') return <DaugirdasKtvCalculator />;
    if (cid === 'aclaramiento-creatinina-orina-24-horas' || tslug === 'aclaramiento-creatinina-orina-24-horas' || tool.id === 'tool-amt-459') return <Clearance24hCalculator />;
    if (cid === 'feli-fraccion-excretada-litio' || tslug === 'feli-fraccion-excretada-litio' || tool.id === 'tool-amt-460') return <FeLiCalculator />;
    if (cid === 'reserva-funcional-renal' || tslug === 'reserva-funcional-renal' || tool.id === 'tool-amt-461') return <RenalFunctionalReserveCalculator />;
    if (cid === 'mapa-calor-kdigo-erc' || tslug === 'mapa-calor-kdigo-erc' || tool.id === 'tool-amt-462') return <KdigoHeatMapCalculator />;
    if (cid === 'isat-saturacion-transferrina-erc' || tslug === 'isat-saturacion-transferrina-erc' || tool.id === 'tool-amt-463') return <TsatinCkdCalculator />;
    if (cid === 'cockcroft-gault-peso-ajustado' || tslug === 'cockcroft-gault-peso-ajustado' || tool.id === 'tool-amt-464') return <CockcroftGaultAdjustedCalculator />;
    if (cid === 'osmolalidad-urinaria-calculada' || tslug === 'osmolalidad-urinaria-calculada' || tool.id === 'tool-amt-465') return <UrineOsmolalityBreakdownCalculator />;
    if (cid === 'reposicion-bicarbonato-atr-tipo-2' || tslug === 'reposicion-bicarbonato-atr-tipo-2' || tool.id === 'tool-amt-466') return <RtaType2BicarbonateCalculator />;
    if (cid === 'relacion-calcio-creatinina-orina-aislada' || tslug === 'relacion-calcio-creatinina-orina-aislada' || tool.id === 'tool-amt-467') return <SpotCalciumCreatinineCalculator />;
    if (cid === 'psi-port-score-neumonia' || tslug === 'psi-port-score-neumonia' || tool.id === 'tool-amt-468') return <PsiPortScoreCalculator />;
    if (cid === 'smart-cop-neumonia-uci' || tslug === 'smart-cop-neumonia-uci' || tool.id === 'tool-amt-469') return <SmartCopCalculator />;
    if (cid === 'criterios-ats-idsa-neumonia-uci' || tslug === 'criterios-ats-idsa-neumonia-uci' || tool.id === 'tool-amt-470') return <AtsIdsaPneumoniaCalculator />;
    if (cid === 'indice-bode-epoc' || tslug === 'indice-bode-epoc' || tool.id === 'tool-amt-471') return <BodeIndexCalculator />;
    if (cid === 'indice-bodex-epoc' || tslug === 'indice-bodex-epoc' || tool.id === 'tool-amt-472') return <BodexIndexCalculator />;

    // Batch 5: Critical Pulmonary Medicine & Mechanical Ventilation (Tools 473 - 497)
    if (cid === 'escala-disnea-mmrc' || tslug === 'escala-disnea-mmrc' || tool.id === 'tool-amt-473') return <MmrcDyspneaCalculator />;
    if (cid === 'cat-copd-assessment-test' || tslug === 'cat-copd-assessment-test' || tool.id === 'tool-amt-474') return <CatScoreCalculator />;
    if (cid === 'clasificacion-gold-epoc-abe' || tslug === 'clasificacion-gold-epoc-abe' || tool.id === 'tool-amt-475') return <GoldClassificationCalculator />;
    if (cid === 'pef-flujo-espiratorio-pico-predicho' || tslug === 'pef-flujo-espiratorio-pico-predicho' || tool.id === 'tool-amt-476') return <PefPercentCalculator />;
    if (cid === 'criterios-light-derrame-pleural' || tslug === 'criterios-light-derrame-pleural' || tool.id === 'tool-amt-477') return <LightsCriteriaCalculator />;
    if (cid === 'gradiente-albumina-liquido-pleural' || tslug === 'gradiente-albumina-liquido-pleural' || tool.id === 'tool-amt-478') return <PleuralAlbuminGradientCalculator />;
    if (cid === 'indice-horowitz-pao2-fio2' || tslug === 'indice-horowitz-pao2-fio2' || tool.id === 'tool-amt-479') return <HorowitzIndexCalculator />;
    if (cid === 'indice-sao2-fio2-rice' || tslug === 'indice-sao2-fio2-rice' || tool.id === 'tool-amt-480') return <RiceIndexCalculator />;
    if (cid === 'indice-oxigenacion-oi-pediatrico' || tslug === 'indice-oxigenacion-oi-pediatrico' || tool.id === 'tool-amt-481') return <OxygenationIndexCalculator />;
    if (cid === 'indice-saturacion-oxigeno-osi' || tslug === 'indice-saturacion-oxigeno-osi' || tool.id === 'tool-amt-482') return <OsiIndexCalculator />;
    if (cid === 'definicion-berlin-sdra' || tslug === 'definicion-berlin-sdra' || tool.id === 'tool-amt-483') return <BerlinArdsCalculator />;
    if (cid === 'driving-pressure-ventilacion-mecanica' || tslug === 'driving-pressure-ventilacion-mecanica' || tool.id === 'tool-amt-484') return <DrivingPressureCalculator />;
    if (cid === 'compliance-pulmonar-estatica' || tslug === 'compliance-pulmonar-estatica' || tool.id === 'tool-amt-485') return <StaticComplianceCalculator />;
    if (cid === 'compliance-pulmonar-dinamica' || tslug === 'compliance-pulmonar-dinamica' || tool.id === 'tool-amt-486') return <DynamicComplianceCalculator />;
    if (cid === 'resistencia-via-aerea-ventilacion' || tslug === 'resistencia-via-aerea-ventilacion' || tool.id === 'tool-amt-487') return <AirwayResistanceCalculator />;
    if (cid === 'indice-rsbi-tobin-destete' || tslug === 'indice-rsbi-tobin-destete' || tool.id === 'tool-amt-488') return <RsbiCalculator />;
    if (cid === 'ventilacion-minuto-y-alveolar' || tslug === 'ventilacion-minuto-y-alveolar' || tool.id === 'tool-amt-489') return <VentilationVolumesCalculator />;
    if (cid === 'fraccion-espacio-muerto-enghoff-bohr' || tslug === 'fraccion-espacio-muerto-enghoff-bohr' || tool.id === 'tool-amt-490') return <DeadSpaceFractionCalculator />;
    if (cid === 'ecuacion-aire-alveolar-pao2' || tslug === 'ecuacion-aire-alveolar-pao2' || tool.id === 'tool-amt-491') return <AlveolarGasCalculator />;
    if (cid === 'escala-somnolencia-epworth' || tslug === 'escala-somnolencia-epworth' || tool.id === 'tool-amt-492') return <EpworthCalculator />;
    if (cid === 'score-cpis-neumonia-ventilador' || tslug === 'score-cpis-neumonia-ventilador' || tool.id === 'tool-amt-493') return <CpisCalculator />;
    if (cid === 'score-murray-dano-pulmonar' || tslug === 'score-murray-dano-pulmonar' || tool.id === 'tool-amt-494') return <MurrayScoreCalculator />;
    if (cid === 'score-hacor-fracaso-vmni' || tslug === 'score-hacor-fracaso-vmni' || tool.id === 'tool-amt-495') return <HacorScoreCalculator />;
    if (cid === 'conversion-spo2-fio2-a-pao2-fio2' || tslug === 'conversion-spo2-fio2-a-pao2-fio2' || tool.id === 'tool-amt-496') return <Spo2ToPao2ConverterCalculator />;
    if (cid === 'contenido-arterial-oxigeno-cao2-do2' || tslug === 'contenido-arterial-oxigeno-cao2-do2' || tool.id === 'tool-amt-497') return <Cao2Do2Calculator />;

    // Batch 6: Advanced Pulmonology & Trauma/ICU Severity (Tools 498 - 522)
    if (cid === 'extraccion-tisular-oxigeno-ero2' || tslug === 'extraccion-tisular-oxigeno-ero2' || tool.id === 'tool-amt-498') return <Ero2Calculator />;
    if (cid === 'shunt-intrapulmonar-qs-qt' || tslug === 'shunt-intrapulmonar-qs-qt' || tool.id === 'tool-amt-499') return <QsQtCalculator />;
    if (cid === 'ajuste-frecuencia-respiratoria-paco2' || tslug === 'ajuste-frecuencia-respiratoria-paco2' || tool.id === 'tool-amt-500') return <RrAdjustmentCalculator />;
    if (cid === 'potencia-mecanica-gattinoni' || tslug === 'potencia-mecanica-gattinoni' || tool.id === 'tool-amt-501') return <MechanicalPowerCalculator />;
    if (cid === 'stop-bang-ponderado-sahos' || tslug === 'stop-bang-ponderado-sahos' || tool.id === 'tool-amt-502') return <StopBangCalculator />;
    if (cid === 'permeabilidad-alveolo-capilar' || tslug === 'permeabilidad-alveolo-capilar' || tool.id === 'tool-amt-503') return <AlveolarPermeabilityCalculator />;
    if (cid === 'constante-tiempo-pulmonar-tau' || tslug === 'constante-tiempo-pulmonar-tau' || tool.id === 'tool-amt-504') return <TimeConstantCalculator />;
    if (cid === 'auto-peep-intrinseca' || tslug === 'auto-peep-intrinseca' || tool.id === 'tool-amt-505') return <AutoPeepCalculator />;
    if (cid === 'dlco-corregida-hemoglobina' || tslug === 'dlco-corregida-hemoglobina' || tool.id === 'tool-amt-506') return <DlcoCorrectionCalculator />;
    if (cid === 'presion-transpulmonar-esofagica' || tslug === 'presion-transpulmonar-esofagica' || tool.id === 'tool-amt-507') return <TranspulmonaryCalculator />;
    if (cid === 'p01-presion-oclusion-esfuerzo' || tslug === 'p01-presion-oclusion-esfuerzo' || tool.id === 'tool-amt-508') return <P01Calculator />;
    if (cid === 'indice-disnea-bdi-tdi-mahler' || tslug === 'indice-disnea-bdi-tdi-mahler' || tool.id === 'tool-amt-509') return <MahlerBdiCalculator />;
    if (cid === 'score-apache-ii-criticos' || tslug === 'score-apache-ii-criticos' || tool.id === 'tool-amt-510') return <ApacheIICalculator />;
    if (cid === 'score-apache-iv-mortalidad-uci' || tslug === 'score-apache-iv-mortalidad-uci' || tool.id === 'tool-amt-511') return <ApacheIVCalculator />;
    if (cid === 'saps-ii-score-gravedad-uci' || tslug === 'saps-ii-score-gravedad-uci' || tool.id === 'tool-amt-512') return <SapsIICalculator />;
    if (cid === 'saps-3-score-mortalidad-uci' || tslug === 'saps-3-score-mortalidad-uci' || tool.id === 'tool-amt-513') return <Saps3Calculator />;
    if (cid === 'injury-severity-score-iss-trauma' || tslug === 'injury-severity-score-iss-trauma' || tool.id === 'tool-amt-514') return <IssCalculator />;
    if (cid === 'revised-trauma-score-rts' || tslug === 'revised-trauma-score-rts' || tool.id === 'tool-amt-515') return <RtsCalculator />;
    if (cid === 'triss-probabilidad-supervivencia-trauma' || tslug === 'triss-probabilidad-supervivencia-trauma' || tool.id === 'tool-amt-516') return <TrissCalculator />;
    if (cid === 'score-gap-mortalidad-trauma' || tslug === 'score-gap-mortalidad-trauma' || tool.id === 'tool-amt-517') return <GapScoreCalculator />;
    if (cid === 'big-score-trauma-pediatrico' || tslug === 'big-score-trauma-pediatrico' || tool.id === 'tool-amt-518') return <BigScoreCalculator />;
    if (cid === 'sipa-shock-index-pediatrico' || tslug === 'sipa-shock-index-pediatrico' || tool.id === 'tool-amt-519') return <SipaCalculator />;
    if (cid === 'criterios-nexus-columna-cervical' || tslug === 'criterios-nexus-columna-cervical' || tool.id === 'tool-amt-520') return <NexusCSpineCalculator />;
    if (cid === 'canadian-c-spine-rule' || tslug === 'canadian-c-spine-rule' || tool.id === 'tool-amt-521') return <CanadianCSpineCalculator />;
    if (cid === 'canadian-ct-head-rule-tac-craneo' || tslug === 'canadian-ct-head-rule-tac-craneo' || tool.id === 'tool-amt-522') return <CanadianCtHeadCalculator />;

    // Batch 7: Emergency & Toxicology
    if (cid === 'criterios-new-orleans-tac-craneo' || tslug === 'criterios-new-orleans-tac-craneo' || tool.id === 'tool-amt-523') return <NewOrleansRuleCalculator />;
    if (cid === 'pecarn-trauma-craneal-pediatrico' || tslug === 'pecarn-trauma-craneal-pediatrico' || tool.id === 'tool-amt-524') return <PecarnCalculator />;
    if (cid === 'nomograma-rumack-matthew-paracetamol' || tslug === 'nomograma-rumack-matthew-paracetamol' || tool.id === 'tool-amt-528') return <RumackMatthewCalculator />;
    if (cid === 'formula-brooke-modificada-quemados' || tslug === 'formula-brooke-modificada-quemados' || tool.id === 'tool-amt-530') return <BrookeBurnCalculator />;
    if (cid === 'score-alvarado-modificado-mantrels' || tslug === 'score-alvarado-modificado-mantrels' || tool.id === 'tool-amt-538') return <AlvaradoBatch7Calculator />;

    // Batch 8: Airway & Neurology
    if (cid === 'algoritmo-secuencia-intubacion-rapida-rsi' || tslug === 'algoritmo-secuencia-intubacion-rapida-rsi' || tool.id === 'tool-amt-548') return <RsiCalculator />;
    if (cid === 'escala-nihss-ictus-agudo' || tslug === 'escala-nihss-ictus-agudo' || tool.id === 'tool-amt-552') return <NihssCalculator />;
    if (cid === 'ich-score-hemorragia-intracerebral' || tslug === 'ich-score-hemorragia-intracerebral' || tool.id === 'tool-amt-560') return <IchScoreCalculator />;

    // Batch 9: Neurocritical & Gastroenterology
    if (cid === 'presion-perfusion-cerebral-ppc' || tslug === 'presion-perfusion-cerebral-ppc' || tool.id === 'tool-amt-581') return <CppCalculator />;
    if (cid === 'score-aims65-hemorragia-digestiva' || tslug === 'score-aims65-hemorragia-digestiva' || tool.id === 'tool-amt-588') return <Aims65Calculator />;
    if (cid === 'score-bisap-pancreatitis-aguda' || tslug === 'score-bisap-pancreatitis-aguda' || tool.id === 'tool-amt-595') return <BisapCalculator />;

    // Batch 10: Hepatology & Endoscopy
    if (cid === 'criterios-forrest-ulcera-peptica' || tslug === 'criterios-forrest-ulcera-peptica' || tool.id === 'tool-amt-601') return <ForrestCalculator />;
    if (cid === 'escala-bristol-heces' || tslug === 'escala-bristol-heces' || tool.id === 'tool-amt-603') return <BristolStoolCalculator />;
    if (cid === 'score-meld-3-actualizado' || tslug === 'score-meld-3-actualizado' || tool.id === 'tool-amt-617') return <Meld3Calculator />;

    // Batch 11: Hepatology & Infections
    if (cid === 'criterios-baveno-vii-cirrosis' || tslug === 'criterios-baveno-vii-cirrosis' || tool.id === 'tool-amt-623') return <BavenoVIICalculator />;
    if (cid === 'maddrey-discriminante-hepatitis-alcoholica' || tslug === 'maddrey-discriminante-hepatitis-alcoholica' || tool.id === 'tool-amt-624') return <MaddreyCalculator />;
    if (cid === 'gasa-gradiente-albumina-ascitis' || tslug === 'gasa-gradiente-albumina-ascitis' || tool.id === 'tool-amt-628') return <GasaCalculator />;
    if (cid === 'criterios-west-haven-encefalopatia' || tslug === 'criterios-west-haven-encefalopatia' || tool.id === 'tool-amt-630') return <WestHavenCalculator />;
    if (cid === 'fib4-ajustado-edad-geriatrico' || tslug === 'fib4-ajustado-edad-geriatrico' || tool.id === 'tool-amt-632') return <Fib4Calculator />;
    if (cid === 'criterios-milan-hepatocarcinoma-trasplante' || tslug === 'criterios-milan-hepatocarcinoma-trasplante' || tool.id === 'tool-amt-637') return <MilanCalculator />;
    if (cid === 'vancomicina-auc24-cim' || tslug === 'vancomicina-auc24-cim' || tool.id === 'tool-amt-643') return <VancomycinAucCalculator />;
    if (cid === 'score-lrinec-fascitis-necrotizante' || tslug === 'score-lrinec-fascitis-necrotizante' || tool.id === 'tool-amt-647') return <LrinecCalculator />;

    // Batch 12: Sepsis & Critical Care
    if (cid === 'score-clostridioides-difficile-idsa' || tslug === 'score-clostridioides-difficile-idsa' || tool.id === 'tool-amt-648') return <CdiffSeverityCalculator />;
    if (cid === 'score-crb-65-atencion-primaria' || tslug === 'score-crb-65-atencion-primaria' || tool.id === 'tool-amt-650') return <Crb65Calculator />;
    if (cid === 'criterios-kocher-artritis-septica' || tslug === 'criterios-kocher-artritis-septica' || tool.id === 'tool-amt-651') return <KocherCalculator />;
    if (cid === 'aminoglucosidos-peso-ajustado-obesidad' || tslug === 'aminoglucosidos-peso-ajustado-obesidad' || tool.id === 'tool-amt-654') return <DosingWeightCalculator />;
    if (cid === 'cociente-glucosa-lcr-sangre' || tslug === 'cociente-glucosa-lcr-sangre' || tool.id === 'tool-amt-658') return <CsfGlucoseCalculator />;
    if (cid === 'surviving-sepsis-bundle-1-hora' || tslug === 'surviving-sepsis-bundle-1-hora' || tool.id === 'tool-amt-672') return <Hour1BundleCalculator />;

    // Batch 13: Hematology & Coagulation
    if (tool.id === 'tool-amt-677' || tslug === 'score-4ts-trombocitopenia-heparina') return <FourTsCalculator />;
    if (tool.id === 'tool-amt-678' || tslug === 'score-padua-tromboembolismo-medico') return <PaduaCalculator />;
    if (tool.id === 'tool-amt-686' || tslug === 'saturacion-transferrina-tsat') return <TsatCalculator />;
    if (tool.id === 'tool-amt-690' || tslug === 'indice-produccion-reticulocitaria-rpi') return <RpiCalculator />;

    // Batch 14: Endocrine & Myeloma
    if (tool.id === 'tool-amt-706' || tslug === 'score-plasmic-ptt-adamts13') return <PlasmicCalculator />;
    if (tool.id === 'tool-amt-709' || tslug === 'conversion-hba1c-glucosa-promedio-eag') return <EagCalculator />;
    if (tool.id === 'tool-amt-710' || tslug === 'homa-ir-resistencia-insulina') return <HomaIrCalculator />;
    if (tool.id === 'tool-amt-720' || tslug === 'escala-burch-wartofsky-tormenta-tiroidea') return <BwpsCalculator />;

    // Batch 15: Endocrine & Metabolism
    if (tool.id === 'tool-amt-723' || tslug === 'calcio-corregido-payne') return <PayneCalciumCalculator />;
    if (tool.id === 'tool-amt-730' || tslug === 'score-findrisc-diabetes') return <FindriscCalculator />;
    if (tool.id === 'tool-amt-745' || tslug === 'holliday-segar-liquidos-pediatricos') return <HollidaySegarCalculator />;

    // Batch 16: Pediatrics & Emergency
    if (tool.id === 'tool-amt-748' || tslug === 'escala-deshidratacion-cds-goldman') return <GoldmanCdsCalculator />;
    if (tool.id === 'tool-amt-752' || tslug === 'score-pram-asma-pediatrico') return <PramCalculator />;
    if (tool.id === 'tool-amt-756' || tslug === 'diametro-tubo-endotraqueal-pediatrico') return <PediatricEttCalculator />;
    if (tool.id === 'tool-amt-757' || tslug === 'energia-desfibrilacion-pediatrica-pals') return <PalsEnergyCalculator />;
    if (tool.id === 'tool-amt-765' || tslug === 'talla-diana-blanco-familiar') return <TargetHeightCalculator />;

    // Batch 17: Pediatrics, Dehydration & Obstetrics
    if (tool.id === 'tool-amt-773' || tslug === 'deficit-agua-hipernatremia-pediatrica') return <PediatricHypernatremicWaterDeficitCalculator />;
    if (tool.id === 'tool-amt-774' || tslug === 'score-pews-alerta-temprana-pediatrica') return <PewsCalculator />;
    if (tool.id === 'tool-amt-780' || tslug === 'dosificacion-antitermicos-pediatricos') return <PediatricAntipyreticsCalculator />;
    if (tool.id === 'tool-amt-782' || tslug === 'peso-fetal-estimado-hadlock') return <HadlockEfwCalculator />;
    if (tool.id === 'tool-amt-791' || tslug === 'criterios-acog-preeclampsia-severidad') return <AcogPreeclampsiaCalculator />;

    // Batch 18: Gynecology, Surgery & Anesthesia
    if (tool.id === 'tool-amt-798' || tslug === 'menopause-rating-scale-mrs') return <MrsCalculator />;
    if (tool.id === 'tool-amt-806' || tslug === 'cinetica-beta-hcg-embarazo-ectopico') return <HcgKineticsCalculator />;
    if (tool.id === 'tool-amt-815' || tslug === 'clasificacion-estado-fisico-asa') return <AsaClassificationTool />;
    if (tool.id === 'tool-amt-820' || tslug === 'surgical-apgar-score-sas') return <SurgicalApgarCalculator />;

    // Fluids & Renal
    if (cid === 'DiuresisCalculator' || tslug === 'calculadora-diuresis') return <DiuresisCalculator />;
    if (cid === 'FluidBalanceCalculator' || tslug === 'calculadora-balance-hidrico') return <FluidBalanceCalculator />;
    if (cid === 'RenalUrine24h' || tslug === 'diuresis-24-horas') return <RenalAdditionalCalculator kind="urine24h" />;
    if (cid === 'RenalBalanceCumulative' || tslug === 'balance-hidrico-acumulado') return <RenalAdditionalCalculator kind="balanceCumulative" />;
    if (cid === 'RenalUAG' || tslug === 'brecha-anionica-urinaria') return <RenalAdditionalCalculator kind="uag" />;
    if (cid === 'RenalUPCR' || tslug === 'relacion-proteina-creatinina-urinaria') return <RenalAdditionalCalculator kind="upcr" />;
    if (cid === 'RenalACR' || tslug === 'relacion-albumina-creatinina-urinaria') return <RenalAdditionalCalculator kind="acr" />;
    if (cid === 'RenalCreatinineChange' || tslug === 'cambio-porcentual-creatinina') return <RenalAdditionalCalculator kind="creatinineChange" />;
    if (cid === 'ckd-epi-calculator' || tslug === 'tfg-ckd-epi' || cid === 'CKDEPICalculator') return <CKDEPICalculator />;
    if (cid === 'cockcroft-gault-calculator' || tslug === 'cockcroft-gault' || cid === 'CockcroftGaultCalculator') return <CockcroftGaultCalculator />;
    if (cid === 'fena-calculator' || tslug === 'fena' || cid === 'FENaCalculator') return <FENaCalculator />;
    if (cid === 'feurea-calculator' || tslug === 'feurea' || cid === 'FEUreaCalculator') return <FEUreaCalculator />;
    if (cid === 'schwartz-calculator' || tslug === 'schwartz-pediatrica' || cid === 'SchwartzPediatricCalculator') return <SchwartzPediatricCalculator />;
    if (cid === 'free-water-deficit-calculator' || tslug === 'deficit-agua-libre' || cid === 'FreeWaterDeficitCalculator') return <FreeWaterDeficitCalculator />;

    // Hematology & Internal Medicine
    if (cid === 'corrected-sodium-calculator' || tslug === 'sodio-corregido-hiperglucemia' || cid === 'CorrectedSodiumGlucoseCalculator') return <CorrectedSodiumGlucoseCalculator />;
    if (cid === 'anion-gap-calculator' || tslug === 'anion-gap' || cid === 'AnionGapCalculator') return <AnionGapCalculator />;
    if (cid === 'osmolality-calculator' || tslug === 'osmolaridad-serica' || cid === 'SerumOsmolalityCalculator') return <SerumOsmolalityCalculator />;
    if (cid === 'corrected-calcium-calculator' || tslug === 'calcio-corregido-albumina' || cid === 'CorrectedCalciumCalculator') return <CorrectedCalciumCalculator />;
    if (cid === 'mentzer-calculator' || tslug === 'indice-mentzer' || cid === 'MentzerIndexCalculator') return <MentzerIndexCalculator />;
    if (cid === 'ganzoni-calculator' || tslug === 'deficit-hierro-ganzoni' || cid === 'GanzoniIronCalculator') return <GanzoniIronCalculator />;
    if (cid === 'anc-calculator' || tslug === 'anc-neutrofilos-absolutos' || cid === 'ANCCalculator') return <ANCCalculator />;

    // Pulmonology
    if (cid === 'aa-gradient-calculator' || tslug === 'gradiente-a-a' || cid === 'AaGradientCalculator') return <AaGradientCalculator />;
    if (cid === 'rox-calculator' || tslug === 'indice-rox' || cid === 'ROXIndexCalculator') return <ROXIndexCalculator />;
    if (cid === 'tidal-volume-calculator' || tslug === 'volumen-corriente-peso-ideal' || cid === 'TidalVolumePBWCalculator') return <TidalVolumePBWCalculator />;

    // Gasometry & Acid-Base
    if (cid === 'gasometry-analyzer' || tslug === 'gasometria-arterial' || tslug === 'analizador-gasometria' || cid === 'GasometryAnalyzerView') return <GasometryAnalyzerView />;

    // Lab Unit Converters
    if (cid === 'lab-unit-converter' || cid === 'lab-converters-hub' || tslug === 'conversor-unidades-laboratorio' || cid === 'LabConvertersView') return <LabConvertersView />;

    // Statistics & Research
    if (
      cid === 'matrix-2x2-calculator' || 
      cid === 'diagnostic-2x2-calculator' || 
      tslug === 'matriz-2x2-diagnostica' || 
      tslug === 'tabla-2x2-diagnostica' || 
      cid === 'Diagnostic2x2Calculator'
    ) return <Diagnostic2x2Calculator />;

    if (
      cid === 'sample-size-calculator' || 
      tslug === 'tamano-muestra' || 
      tslug === 'tamano-muestra-proporcion' || 
      cid === 'SampleSizeCalculator'
    ) return <SampleSizeCalculator />;

    // Students & Residents High Yield Center
    if (
      cid === 'students-flashcards' || 
      cid === 'student-flashcards' || 
      cid === 'clinical-cases-simulator' || 
      cid === 'exam-questions-bank' || 
      tslug === 'flashcards-medicas' || 
      tslug === 'generador-casos-clinicos' || 
      tslug === 'generador-preguntas-examen' || 
      tslug === 'banco-preguntas-mir-usmle' || 
      tslug === 'simulador-casos-clinicos'
    ) return <StudentsCenterView />;

    // Emergency, Critical Care & Neurology
    if (cid === 'curb-65-calculator' || tslug === 'curb-65' || cid === 'CURB65Calculator') return <CURB65Calculator />;
    if (cid === 'gcs-calculator' || tslug === 'glasgow-coma-scale' || cid === 'GCSCalculator') return <GCSCalculator />;
    if (cid === 'abcd2-calculator' || tslug === 'abcd2' || cid === 'ABCD2Calculator') return <ABCD2Calculator />;
    if (cid === 'qsofa-calculator' || tslug === 'qsofa' || cid === 'QSOFACalculator') return <QSOFACalculator />;
    if (cid === 'sirs-calculator' || tslug === 'sirs' || cid === 'SIRSCalculator') return <SIRSCalculator />;
    if (cid === 'sofa-calculator' || tslug === 'sofa' || cid === 'SOFACalculator') return <SOFACalculator />;
    if (cid === 'wells-pe-calculator' || tslug === 'wells-tep' || cid === 'WellsPECalculator') return <WellsPECalculator />;
    if (cid === 'wells-dvt-calculator' || tslug === 'wells-tvp' || cid === 'WellsDVTCalculator') return <WellsDVTCalculator />;

    // Gastroenterology & Hepatology
    if (cid === 'child-pugh-calculator' || tslug === 'child-pugh' || cid === 'ChildPughCalculator') return <ChildPughCalculator />;
    if (cid === 'meld-na-calculator' || tslug === 'meld-na' || cid === 'MELDNaCalculator') return <MELDNaCalculator />;
    if (cid === 'fib4-calculator' || tslug === 'fib-4' || cid === 'FIB4Calculator') return <FIB4Calculator />;
    if (cid === 'glasgow-blatchford-calculator' || tslug === 'glasgow-blatchford' || cid === 'GlasgowBlatchfordCalculator') return <GlasgowBlatchfordCalculator />;
    if (cid === 'alvarado-calculator' || tslug === 'alvarado' || cid === 'AlvaradoCalculator') return <AlvaradoCalculator />;

    // Surgery & Perioperative
    if (cid === 'rcri-calculator' || tslug === 'rcri-lee' || cid === 'RCRICalculator') return <RCRICalculator />;
    if (cid === 'stop-bang-calculator' || tslug === 'stop-bang' || cid === 'STOPBANGCalculator') return <STOPBANGCalculator />;

    // Psychiatry
    if (cid === 'phq-9-calculator' || tslug === 'phq-9' || cid === 'PHQ9Calculator') return <PHQ9Calculator />;
    if (cid === 'gad7-calculator' || tslug === 'gad-7' || cid === 'GAD7Calculator') return <GAD7Calculator />;

    // Pediatrics & Neonatology
    if (cid === 'apgar-calculator' || tslug === 'apgar' || cid === 'ApgarCalculator') return <ApgarCalculator />;
    if (cid === 'silverman-calculator' || tslug === 'silverman-andersen' || cid === 'SilvermanAndersenCalculator') return <SilvermanAndersenCalculator />;
    if (cid === 'pediatric-dosing-calculator' || tslug === 'dosis-pediatrica-peso' || cid === 'PediatricDosingCalculator') return <PediatricDosingCalculator />;

    // Obstetrics
    if (cid === 'gestational-age-calculator' || tslug === 'edad-gestacional-fum' || cid === 'GestationalAgeCalculator') return <GestationalAgeCalculator />;
    if (cid === 'bishop-calculator' || tslug === 'bishop-score' || cid === 'BishopScoreCalculator') return <BishopScoreCalculator />;

    // Pharmacology
    if (cid === 'weight-dosing-calculator' || tslug === 'dosis-por-peso' || cid === 'DoseByWeightCalculator') return <DoseByWeightCalculator />;
    if (cid === 'iv-infusion-calculator' || tslug === 'velocidad-infusion-iv' || cid === 'IVInfusionRateCalculator') return <IVInfusionRateCalculator />;
    if (
      cid === 'corticosteroid-converter' || 
      cid === 'steroid-converter' || 
      tslug === 'corticoides-equivalencia' || 
      tslug === 'conversion-corticosteroides' || 
      cid === 'CorticosteroidConverterView'
    ) return <CorticosteroidConverterView />;

    // Explicit V27 equation mapping (never infer a formula from catalog prose).
    if (Object.prototype.hasOwnProperty.call(EXPANDED_V27, tslug)) return <ExpandedV27Calculator key={tslug} slug={tslug} />;

    // Fallback Generic Protocol View
    return <GenericClinicalToolView tool={tool} />;
  };

  return (
    <div id="comienzo-calculadora" className="space-y-6 py-2">
      {/* Header & Meta */}
      <div className="clinical-calculator-header rounded-2xl border border-[#e1eaf6] space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
                navigate(`/categoria/${category.slug}`);
              }}
              className="px-3 py-1 rounded-lg text-xs font-mono font-bold bg-teal-500/10 text-teal-400 border border-teal-500/30 hover:bg-teal-500/20 transition-colors uppercase cursor-pointer"
            >
              {category.spanishName}
            </button>
            <span className="text-xs text-slate-500 font-mono">CAT-#{tool.catalogNumber}</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setBookmarked(!bookmarked)}
              className={`p-2 rounded-xl border text-xs flex items-center gap-1.5 transition-colors cursor-pointer ${
                bookmarked 
                  ? 'bg-amber-500/20 text-amber-300 border-amber-500/40' 
                  : 'bg-slate-800/80 hover:bg-slate-800 text-slate-400 hover:text-slate-200 border-slate-700'
              }`}
              title="Guardar en favoritos"
            >
              <Bookmark className="w-4 h-4" />
            </button>

            <button
              onClick={handleShare}
              className="p-2 rounded-xl bg-slate-800/80 hover:bg-slate-800 text-slate-400 hover:text-slate-200 border border-slate-700 text-xs flex items-center gap-1.5 transition-colors cursor-pointer"
              title="Copiar enlace"
            >
              {copied ? <Check className="w-4 h-4 text-teal-400" /> : <Share2 className="w-4 h-4" />}
            </button>

            <button
              onClick={handlePrint}
              className="p-2 rounded-xl bg-slate-800/80 hover:bg-slate-800 text-slate-400 hover:text-slate-200 border border-slate-700 text-xs hidden sm:flex items-center gap-1.5 transition-colors cursor-pointer"
              title="Imprimir informe clínico"
            >
              <Printer className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            {tool.name}
          </h1>
          <p className="text-sm sm:text-base text-slate-300 mt-1 leading-relaxed">
            {!isClinicallyApproved
              ? 'Ficha del catálogo pendiente de revisión editorial y clínica; las indicaciones, interpretaciones y referencias originales no están certificadas.'
              : tool.description}
          </p>
        </div>

        {/* Keywords / Tags */}
        <div className="flex flex-wrap gap-1.5 pt-1">
          {tool.keywords.map((tag, idx) => (
            <span key={idx} className="px-2.5 py-0.5 rounded-md text-[11px] bg-slate-950 text-slate-400 border border-slate-800">
              #{tag}
            </span>
          ))}
        </div>
      </div>

      {!isClinicallyApproved && (
        <div role="status" className="clinical-status-warning">
          <strong>Herramienta en revisión:</strong> la ficha del inventario no implica validación clínica.
          {Object.prototype.hasOwnProperty.call(EXPANDED_V27, tool.slug)
            ? ' Hay una ecuación implementada con pruebas aritméticas; aún requiere revisión clínica independiente.'
            : ' Puede que el cálculo esté deshabilitado hasta disponer de un algoritmo comprobado.'}
        </div>
      )}

      {/* Interactive Tool Implementation */}
      <div className="clinical-calculator-content min-h-[300px]">
        {renderInteractiveComponent()}
      </div>

      {/* Clinical Evidence, Reference & Formula Info Card */}
      <div className="clinical-evidence-panel rounded-2xl p-5 sm:p-7 space-y-4">
        <h3 className="text-base font-bold text-white flex items-center gap-2">
          <BookOpen className="w-4 h-4 text-teal-400" />
          Fórmula, Fundamento Fisiopatológico y Evidencia
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm text-slate-300">
          <div className="bg-slate-950/70 p-4 rounded-xl border border-slate-800 space-y-2">
            <span className="font-bold text-slate-400 uppercase tracking-wider text-xs block">
              Ecuación y Definición Clínica
            </span>
            <div className="p-3 bg-slate-900 rounded-lg font-mono text-teal-300 border border-slate-800/80 text-xs">
              {EXPANDED_V27[tool.slug]?.formula ?? (!isClinicallyApproved ? 'Algoritmo o fórmula pendiente de revisión' : (tool.formula || 'Algoritmo o fórmula pendiente de revisión'))}
            </div>
            <p className="text-xs text-slate-400 leading-relaxed pt-1">
              {!isClinicallyApproved
                ? 'Descripción y evidencia pendientes de comprobación; no asumir que las afirmaciones del inventario son recomendaciones clínicas.'
                : (tool.shortDescription || tool.description)}
            </p>
          </div>

          <div className="bg-slate-950/70 p-4 rounded-xl border border-slate-800 space-y-2">
            <span className="font-bold text-slate-400 uppercase tracking-wider text-xs block">
              Referencias del inventario (verificar fuentes y vigencia)
            </span>
            {tool.references && tool.references.length > 0 ? (
              <ul className="space-y-1.5 text-xs text-slate-400">
                {tool.references.map((ref, idx) => (
                  <li key={idx} className="flex items-start gap-1.5">
                    <span className="text-teal-400 font-mono font-bold">[{idx + 1}]</span>
                    <span>
                      {ref.title}
                      {ref.journal && <em className="text-slate-500"> — {ref.journal} ({ref.year || ''})</em>}
                    </span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-xs text-slate-500">
                Sin referencias verificadas consignadas para esta herramienta.
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Related Clinical Tools Section */}
      {tool.relatedToolSlugs && tool.relatedToolSlugs.length > 0 && (
        <div className="clinical-evidence-panel rounded-2xl p-5 sm:p-7 space-y-4">
          <h3 className="text-base font-bold text-white flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-teal-400" />
            Herramientas Clínicas Relacionadas
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
            {tool.relatedToolSlugs.map((relSlug) => {
              const relTool = getToolBySlug(relSlug);
              if (!relTool || !isReleaseCandidate(relTool.slug)) return null;
              return (
                <div
                  key={relSlug}
                  onClick={() => {
                    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
                    navigate(relTool.route);
                  }}
                  className="p-4 bg-slate-950/80 hover:bg-slate-950 border border-slate-800 hover:border-teal-500/50 rounded-xl cursor-pointer transition-all flex flex-col justify-between space-y-2 group shadow-sm"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono text-teal-400 font-bold uppercase">
                      CAT-#{relTool.catalogNumber}
                    </span>
                    <span className="text-[11px] font-mono text-slate-500 group-hover:text-teal-300">
                      Abrir →
                    </span>
                  </div>
                  <h4 className="text-xs font-semibold text-white group-hover:text-teal-300 transition-colors line-clamp-1">
                    {relTool.shortName || relTool.name}
                  </h4>
                  <p className="text-[11px] text-slate-400 line-clamp-2 leading-relaxed">
                    {relTool.status === 'needs-review' ? 'Ficha y resultados pendientes de validación clínica.' : (relTool.shortDescription || relTool.description)}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};

// Interactive Clinical Tool Assessment View for standard catalog algorithms
// V27: fail closed. A generic form must never invent a clinical score or risk level.
const GenericClinicalToolView: React.FC<{ tool: MedicalTool }> = ({ tool }) => {
  const blocker = (pendingEngineReasons as Record<string,{category:string;reason:string;reference:string}>)[tool.slug];
  return <section role="status" aria-label="Herramienta pendiente de validación" className="bg-slate-900 border border-amber-700/60 rounded-2xl p-6 sm:p-8 space-y-4">
    <h3 className="text-xl font-bold text-white">{tool.name}</h3>
    <p className="text-sm text-slate-300">La descripción original está pendiente de revisión médica y editorial.</p>
    <div className="rounded-xl border border-amber-700/60 bg-amber-950/30 p-4 space-y-2">
      <p className="font-semibold text-amber-200">Cálculo no disponible — pendiente de validación</p>
      <p className="text-sm text-slate-200">Esta herramienta todavía no dispone de una implementación clínica específica verificada. No se genera ninguna puntuación, diagnóstico, clasificación de riesgo ni recomendación de tratamiento.</p>
      <p className="text-xs text-slate-400">La presencia de esta página en el catálogo no significa que su algoritmo haya sido validado. No utilizar para decisiones clínicas.</p>
      {blocker ? <p className="text-sm text-amber-100"><strong>Motivo específico:</strong> {blocker.reason}</p> : null}
      {blocker?.reference ? <p className="text-sm"><a className="text-teal-300 underline break-all" href={blocker.reference} target="_blank" rel="noopener noreferrer">Consultar referencia externa oficial o técnica</a></p> : null}
    </div>
  </section>;
};
