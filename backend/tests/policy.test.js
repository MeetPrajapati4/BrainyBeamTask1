import test from 'node:test'
import assert from 'node:assert/strict'
import { allowed } from '../src/utils/policy.js'
const admin = { id: 1, role: 'admin' }
const customer = { id: 2, role: 'customer' }
const access = { kind: 'access', role: 'admin', sub: '1', mfa: true }
for (const [name,user,claims,role,expected] of [
  ['guest',null,null,'admin',false],
  ['wrong role',customer,{...access,role:'customer',sub:'2'},'admin',false],
  ['no second factor',admin,{...access,mfa:false},'admin',false],
  ['challenge only',admin,{...access,kind:'challenge'},'admin',false],
  ['role revoked',{...admin,role:'customer'},access,'admin',false],
  ['wrong subject',admin,{...access,sub:'3'},'admin',false],
  ['verified admin',admin,access,'admin',true],
  ['signed in customer',customer,{kind:'access',sub:'2',role:'customer'},'customer',true]
]) test(name, () => assert.equal(allowed(user,claims,role),expected))
