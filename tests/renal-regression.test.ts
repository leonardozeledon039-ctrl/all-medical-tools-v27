import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateCockcroftGault,
  calculateCKDEPI2021,
  calculateSchwartzPediatric,
  calculateFENa,
  calculateFEUrea,
  calculateBedsideSchwartz,
  calculateFreeWaterDeficit
} from '../src/calculators/renal.ts';
import { CalculationResult } from '../src/types/index.ts';

/**
 * Safely converts and verifies that a CalculationResult value is numeric.
 * Avoids TS2345 (string | number not assignable to number)
 * and TS2365 (operators <, > cannot be applied to string | number and number).
 */
function ensureNumeric(value: number | string): number {
  if (typeof value === 'number') {
    return value;
  }
  const parsed = Number(value);
  if (Number.isNaN(parsed)) {
    throw new TypeError(`Expected numeric value but received: ${String(value)}`);
  }
  return parsed;
}

test('Cockcroft-Gault Equation - Clinical Regression Tests', async (t) => {
  await t.test('calculates normal clearance for adult male (60y, 72kg, SCr 1.0)', () => {
    const result: CalculationResult = calculateCockcroftGault(60, 72, 1.0, 'male');
    const numValue = ensureNumeric(result.value);

    assert.strictEqual(numValue, 80);
    assert.strictEqual(result.formattedValue, '80.0');
    assert.strictEqual(result.unit, 'mL/min');
    assert.strictEqual(result.riskLevel, 'low');
    assert.ok(numValue >= 60 && numValue < 90);
  });

  await t.test('calculates adjusted clearance for elderly female (70y, 50kg, SCr 1.5)', () => {
    const result: CalculationResult = calculateCockcroftGault(70, 50, 1.5, 'female');
    const numValue = ensureNumeric(result.value);

    assert.strictEqual(numValue, 27.5);
    assert.strictEqual(result.formattedValue, '27.5');
    assert.strictEqual(result.riskLevel, 'high');
    assert.ok(numValue >= 15 && numValue < 30);
  });

  await t.test('detects severe/terminal renal impairment (80y, 60kg, SCr 4.0)', () => {
    const result: CalculationResult = calculateCockcroftGault(80, 60, 4.0, 'male');
    const numValue = ensureNumeric(result.value);

    assert.strictEqual(numValue, 12.5);
    assert.strictEqual(result.formattedValue, '12.5');
    assert.strictEqual(result.riskLevel, 'critical');
    assert.ok(numValue < 15);
  });

  await t.test('handles invalid or zero parameters safely', () => {
    const zeroResult: CalculationResult = calculateCockcroftGault(0, 70, 1.0, 'male');
    assert.strictEqual(ensureNumeric(zeroResult.value), 0);
    assert.strictEqual(zeroResult.formattedValue, '--');

    const negativeScrResult: CalculationResult = calculateCockcroftGault(50, 70, -0.5, 'male');
    assert.strictEqual(ensureNumeric(negativeScrResult.value), 0);
    assert.strictEqual(negativeScrResult.formattedValue, '--');
  });
});

test('CKD-EPI 2021 Equation - Clinical Regression Tests', async (t) => {
  await t.test('calculates normal eGFR for adult male (50y, SCr 0.9)', () => {
    const result: CalculationResult = calculateCKDEPI2021(0.9, 50, 'male');
    const numValue = ensureNumeric(result.value);

    assert.strictEqual(numValue, 104);
    assert.strictEqual(result.formattedValue, '104');
    assert.strictEqual(result.riskLevel, 'normal');
    assert.ok(numValue >= 90);
  });

  await t.test('calculates Stage 3b CKD for female (65y, SCr 1.4)', () => {
    const result: CalculationResult = calculateCKDEPI2021(1.4, 65, 'female');
    const numValue = ensureNumeric(result.value);

    assert.strictEqual(numValue, 42);
    assert.strictEqual(result.formattedValue, '42');
    assert.strictEqual(result.riskLevel, 'high');
    assert.ok(numValue >= 30 && numValue < 45);
  });

  await t.test('detects Stage 5 Kidney Failure for male (60y, SCr 6.0)', () => {
    const result: CalculationResult = calculateCKDEPI2021(6.0, 60, 'male');
    const numValue = ensureNumeric(result.value);

    assert.strictEqual(numValue, 10);
    assert.strictEqual(result.formattedValue, '10');
    assert.strictEqual(result.riskLevel, 'critical');
    assert.ok(numValue < 15);
  });

  await t.test('guards against pediatric age < 18 or invalid creatinine', () => {
    const pediatricResult: CalculationResult = calculateCKDEPI2021(1.0, 16, 'male');
    assert.strictEqual(ensureNumeric(pediatricResult.value), 0);
    assert.strictEqual(pediatricResult.formattedValue, '--');

    const invalidScr: CalculationResult = calculateCKDEPI2021(0, 45, 'female');
    assert.strictEqual(ensureNumeric(invalidScr.value), 0);
    assert.strictEqual(invalidScr.formattedValue, '--');
  });
});

test('Pediatric Schwartz Formulas - Clinical Regression Tests', async (t) => {
  await t.test('calculateSchwartzPediatric with standard k factor (120 cm, SCr 0.6)', () => {
    const result: CalculationResult = calculateSchwartzPediatric(120, 0.6);
    const numValue = ensureNumeric(result.value);

    assert.strictEqual(numValue, 82.6);
    assert.strictEqual(result.formattedValue, '82.6');
    assert.strictEqual(result.riskLevel, 'moderate');
    assert.ok(numValue >= 60 && numValue < 90);
  });

  await t.test('calculateBedsideSchwartz 2009 (110 cm, SCr 0.5)', () => {
    const result: CalculationResult = calculateBedsideSchwartz(110, 0.5);
    const numValue = ensureNumeric(result.value);

    assert.strictEqual(numValue, 90.9);
    assert.strictEqual(result.formattedValue, '90.9 mL/min/1.73m²');
    assert.strictEqual(result.riskLevel, 'normal');
    assert.ok(numValue >= 90);
  });

  await t.test('calculateBedsideSchwartz with severe impairment (80 cm, SCr 1.8)', () => {
    const result: CalculationResult = calculateBedsideSchwartz(80, 1.8);
    const numValue = ensureNumeric(result.value);

    assert.strictEqual(numValue, 18.4);
    assert.strictEqual(result.riskLevel, 'high');
    assert.ok(numValue < 60);
  });

  await t.test('handles invalid pediatric inputs safely', () => {
    const invalidResult: CalculationResult = calculateBedsideSchwartz(0, 0.8);
    assert.strictEqual(ensureNumeric(invalidResult.value), 0);
    assert.strictEqual(invalidResult.formattedValue, '--');
  });
});

test('Fractional Excretion of Sodium (FENa) - Clinical Regression Tests', async (t) => {
  await t.test('detects prerenal azotemia (FENa < 1%)', () => {
    const result: CalculationResult = calculateFENa(15, 140, 100, 2.0);
    const numValue = ensureNumeric(result.value);

    assert.strictEqual(numValue, 0.21);
    assert.strictEqual(result.formattedValue, '0.21%');
    assert.strictEqual(result.riskLevel, 'moderate');
    assert.ok(numValue < 1.0);
  });

  await t.test('detects intrinsic acute tubular necrosis (FENa > 2%)', () => {
    const result: CalculationResult = calculateFENa(50, 135, 30, 2.5);
    const numValue = ensureNumeric(result.value);

    assert.strictEqual(numValue, 3.09);
    assert.strictEqual(result.formattedValue, '3.09%');
    assert.strictEqual(result.riskLevel, 'high');
    assert.ok(numValue > 2.0);
  });

  await t.test('identifies intermediate indeterminate zone (FENa between 1% and 2%)', () => {
    const result: CalculationResult = calculateFENa(30, 140, 50, 3.5);
    const numValue = ensureNumeric(result.value);

    assert.strictEqual(numValue, 1.5);
    assert.strictEqual(result.formattedValue, '1.50%');
    assert.strictEqual(result.riskLevel, 'normal');
    assert.ok(numValue >= 1.0 && numValue <= 2.0);
  });

  await t.test('handles incomplete lab inputs safely', () => {
    const incompleteResult: CalculationResult = calculateFENa(0, 140, 100, 2.0);
    assert.strictEqual(ensureNumeric(incompleteResult.value), 0);
    assert.strictEqual(incompleteResult.formattedValue, '--');
  });
});

test('Fractional Excretion of Urea (FEUrea) - Clinical Regression Tests', async (t) => {
  await t.test('detects prerenal pattern in diuretic setting (FEUrea < 35%)', () => {
    const result: CalculationResult = calculateFEUrea(300, 60, 80, 2.0);
    const numValue = ensureNumeric(result.value);

    assert.strictEqual(numValue, 12.5);
    assert.strictEqual(result.formattedValue, '12.5%');
    assert.strictEqual(result.riskLevel, 'moderate');
    assert.ok(numValue < 35);
  });

  await t.test('detects intrinsic pattern (FEUrea >= 35%)', () => {
    const result: CalculationResult = calculateFEUrea(600, 40, 30, 2.0);
    const numValue = ensureNumeric(result.value);

    assert.strictEqual(numValue, 100);
    assert.strictEqual(result.formattedValue, '100.0%');
    assert.strictEqual(result.riskLevel, 'high');
    assert.ok(numValue >= 35);
  });

  await t.test('handles missing urea/creatinine lab values safely', () => {
    const missingResult: CalculationResult = calculateFEUrea(0, 40, 30, 2.0);
    assert.strictEqual(ensureNumeric(missingResult.value), 0);
    assert.strictEqual(missingResult.formattedValue, '--');
  });
});

test('Free Water Deficit in Hypernatremia - Clinical Regression Tests', async (t) => {
  await t.test('calculates deficit for adult male (70kg, Na 160, target 140)', () => {
    const result: CalculationResult = calculateFreeWaterDeficit(160, 70, 'male', 'adult', 140);
    const numValue = ensureNumeric(result.value);

    assert.strictEqual(numValue, 6.0);
    assert.strictEqual(result.formattedValue, '6.0');
    assert.strictEqual(result.unit, 'Litros');
    assert.strictEqual(result.riskLevel, 'high');
    assert.ok(numValue > 0);
  });

  await t.test('calculates deficit for elderly female (60kg, Na 154, target 140)', () => {
    const result: CalculationResult = calculateFreeWaterDeficit(154, 60, 'female', 'elderly', 140);
    const numValue = ensureNumeric(result.value);

    assert.strictEqual(numValue, 2.7);
    assert.strictEqual(result.formattedValue, '2.7');
    assert.strictEqual(result.riskLevel, 'high');
  });

  await t.test('handles normonatremic or hyponatremic inputs safely', () => {
    const normalNaResult: CalculationResult = calculateFreeWaterDeficit(138, 70, 'male');
    assert.strictEqual(ensureNumeric(normalNaResult.value), 0);
    assert.strictEqual(normalNaResult.formattedValue, '--');
  });
});
