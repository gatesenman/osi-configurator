import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import type { OsiModel, OsiDataset, OsiField, OsiRelationship, OsiMetric, OsiAiContext } from '../lib/osi-types.ts'
import { lintModel } from '../lib/osi-lint.ts'

const ai = (): OsiAiContext => ({
  enabled: false,
  mode: 'structured',
  text: '',
  instructions: '',
  synonyms: [],
  examples: [],
  extra: '',
})

function field(id: string, name: string, expr = 'id'): OsiField {
  return {
    id,
    name,
    dialects: [{ id: `${id}-d`, dialect: 'ANSI_SQL', expression: expr }],
    dimensionMode: 'none',
    label: '',
    description: '',
    aiContext: ai(),
    customExtensions: [],
  }
}

function dataset(partial: Partial<OsiDataset> & Pick<OsiDataset, 'id' | 'name'>): OsiDataset {
  return {
    source: 'analytics.public.t',
    primaryKey: ['id'],
    uniqueKeys: [],
    description: 'ok',
    aiContext: ai(),
    fields: [field(`${partial.id}-id`, 'id')],
    customExtensions: [],
    ...partial,
  }
}

function rel(partial: Partial<OsiRelationship> & Pick<OsiRelationship, 'id' | 'name' | 'fromDatasetId' | 'toDatasetId'>): OsiRelationship {
  return {
    fromColumns: ['id'],
    toColumns: ['id'],
    aiContext: ai(),
    customExtensions: [],
    ...partial,
  }
}

function metric(partial: Partial<OsiMetric> & Pick<OsiMetric, 'id' | 'name'>): OsiMetric {
  return {
    dialects: [{ id: `${partial.id}-d`, dialect: 'ANSI_SQL', expression: 'SUM(amount)' }],
    description: 'ok',
    aiContext: ai(),
    customExtensions: [],
    ...partial,
  }
}

function model(partial: Partial<OsiModel> = {}): OsiModel {
  const ds = dataset({ id: 'ds1', name: 'orders' })
  return {
    name: 'sales_model',
    description: 'ok',
    aiContext: ai(),
    datasets: [ds],
    relationships: [],
    metrics: [],
    customExtensions: [],
    ...partial,
  }
}

describe('osi lint name and join guards', () => {
  it('flags empty and whitespace-only dataset or field names', () => {
    const issues = lintModel(model({
      datasets: [dataset({ id: 'ds1', name: '   ', fields: [field('f1', '')], description: 'ok' })],
    }))
    const empty = issues.filter((i) => i.rule === 'empty-name')
    assert.ok(empty.length >= 2, `expected empty-name issues, got ${JSON.stringify(issues)}`)
    assert.ok(empty.every((i) => i.severity === 'error'))
  })

  it('flags undeclared to_columns the same way as from_columns', () => {
    const orders = dataset({ id: 'ds1', name: 'orders', fields: [field('f1', 'id'), field('f2', 'customer_id')], primaryKey: ['id'] })
    const customers = dataset({ id: 'ds2', name: 'customers', fields: [field('c1', 'id')], primaryKey: ['id'] })
    const issues = lintModel(model({
      datasets: [orders, customers],
      relationships: [rel({
        id: 'r1',
        name: 'orders_customer',
        fromDatasetId: 'ds1',
        toDatasetId: 'ds2',
        fromColumns: ['customer_id'],
        toColumns: ['cust_id'],
      })],
    }))
    const undeclared = issues.filter((i) => i.rule === 'undeclared-column' && i.message.includes('to'))
    assert.equal(undeclared.length, 1, `expected to-column undeclared, got ${JSON.stringify(issues)}`)
  })

  it('treats trimmed and case-insensitive names as duplicates', () => {
    const issues = lintModel(model({
      datasets: [
        dataset({ id: 'ds1', name: 'orders', description: 'ok' }),
        dataset({ id: 'ds2', name: ' Orders ', source: 'analytics.public.o2', description: 'ok' }),
      ],
    }))
    const dup = issues.filter((i) => i.rule === 'duplicate-name' && i.message.includes('数据集'))
    assert.equal(dup.length, 1, `expected duplicate dataset name, got ${JSON.stringify(issues)}`)
    assert.equal(dup[0].severity, 'error')
  })

  it('treats trimmed metric names as duplicates', () => {
    const issues = lintModel(model({
      metrics: [
        metric({ id: 'm1', name: 'gmv' }),
        metric({ id: 'm2', name: 'gmv ' }),
      ],
    }))
    const dup = issues.filter((i) => i.rule === 'duplicate-name' && i.message.includes('指标'))
    assert.equal(dup.length, 1, `expected duplicate metric name, got ${JSON.stringify(issues)}`)
  })

  it('errors when a relationship has empty join columns', () => {
    const a = dataset({ id: 'ds1', name: 'orders', description: 'ok' })
    const b = dataset({ id: 'ds2', name: 'customers', source: 'analytics.public.c', description: 'ok' })
    const issues = lintModel(model({
      datasets: [a, b],
      relationships: [rel({
        id: 'r1',
        name: 'orders_customer',
        fromDatasetId: 'ds1',
        toDatasetId: 'ds2',
        fromColumns: [],
        toColumns: [],
      })],
    }))
    const emptyJoin = issues.filter((i) => i.rule === 'empty-join-columns')
    assert.equal(emptyJoin.length, 1, `expected empty-join-columns, got ${JSON.stringify(issues)}`)
    assert.equal(emptyJoin[0].severity, 'error')
  })
})
