import {PGlite} from '@electric-sql/pglite'
import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'

const db=new PGlite()
const run=file=>db.exec(readFileSync('supabase/'+file,'utf8').replace(/^\uFEFF/,''))
const count=async table=>Number((await db.query('select count(*) as n from '+table)).rows[0].n)
try {
 await db.exec('create role anon; create role authenticated;')
 for(const file of ['migrations/001_plans.sql','migrations/002_editorial.sql','seed.sql','example-post.sql']) await run(file)
 assert.equal(await count('plans'),6)
 assert.equal(await count('posts'),1)
 await assert.rejects(db.exec("update plans set meals='[{}, {}, {}, {}]'"),{code:'23514'})
 await db.exec("update plans set published=false where slug='rainbow-chickpea'")
 for (const role of ['anon','authenticated']){
  await db.exec('set role '+role)
  assert.equal(await count('plans'),5)
  assert.equal(await count('posts'),0)
  for(const table of ['posts','plans']){
   for(const sql of ['delete from '+table,'update '+table+' set published=true','insert into '+table+' default values'])
    await assert.rejects(db.exec(sql),{code:'42501'})
  }
  await db.exec('reset role')
 }
 await db.exec("update posts set published=true,published_at=now()+interval '1 day'; set role anon")
 assert.equal(await count('posts'),0)
 await db.exec('reset role; update posts set published_at=null; set role anon')
 assert.equal(await count('posts'),1)
 assert.equal((await db.query('select plans.title from posts left join plans on posts.plan_id=plans.id')).rows[0].title,null)
 await db.exec('reset role; update posts set published=false; set role anon')
 assert.equal(await count('posts'),0)
 await db.exec(`reset role;
 create schema auth;
 create table auth.users(id uuid primary key);
 insert into auth.users values ('00000000-0000-0000-0000-000000000001');
 create function auth.uid() returns uuid language sql stable as
 $$ select current_setting('test.uid')::uuid $$;
 grant usage on schema auth to authenticated;`)
 await run('migrations/003_editors.sql')
 await run('migrations/004_products.sql')
 await db.exec(`insert into editors select id from auth.users;
 set role authenticated;set test.uid='00000000-0000-0000-0000-000000000002';`)
 const addProduct="insert into products(title,slug,category,summary,price) values('Guide','guide','PDF','Test','USD 5')"
 await assert.rejects(db.exec(addProduct),{code:'42501'})
 assert.equal(await count('editors'),0)
 assert.equal(await count('posts'),0)
 assert.equal(await count('plans'),5)
 await assert.rejects(db.exec('insert into editors values(auth.uid())'),{code:'42501'})
 await assert.rejects(db.exec("insert into posts(slug,title,summary,body,author,image) values ('test','T','S','B','A',0)"),{code:'42501'})
 assert.equal((await db.query("update plans set published=false returning id")).rows.length,0)
 assert.equal((await db.query('delete from plans returning id')).rows.length,0)
 await db.exec("set test.uid='00000000-0000-0000-0000-000000000001'")
 assert.equal(await count('editors'),1)
 assert.equal(await count('plans'),6)
 assert.equal(await count('posts'),1)
 await db.exec("insert into posts(slug,title,summary,body,author,image) values ('test','T','S','B','A',0)")
 assert.equal((await db.query("update posts set published=true where slug='test' returning id")).rows.length,1)
 assert.equal((await db.query("delete from posts where slug='test' returning id")).rows.length,1)
 await db.exec(addProduct)
 assert.equal(await count('products'),1)
 await assert.rejects(db.exec("update products set published=true,gumroad_url='https://gumroad.com.example.com/l/a'"),{code:'23514'})
 await db.exec("set role anon")
 assert.equal(await count('products'),0)
 await db.exec("set role authenticated;update products set published=true,gumroad_url='https://shop.gumroad.com/l/guide';set role anon")
 assert.equal(await count('products'),1)
 assert.equal((await db.query("select title from products where slug='guide'")).rows[0].title,'Guide')
 await db.exec("set role authenticated;set test.uid='00000000-0000-0000-0000-000000000002'")
 assert.equal((await db.query('delete from products returning id')).rows.length,0)
 assert.equal((await db.query('update products set published=false returning id')).rows.length,0)
 await db.exec("set test.uid='00000000-0000-0000-0000-000000000001'")
 assert.equal((await db.query("update products set title='Updated',featured=true,published=false returning title")).rows[0].title,'Updated')
 await db.exec('set role anon')
 assert.equal(await count('products'),0)
 await db.exec('set role authenticated')
 assert.equal((await db.query('delete from products returning id')).rows.length,1)
 console.log('Passed digital product CRUD and visibility checks.')
 console.log('Passed editor and non-editor access checks.')
 console.log('Passed migrations, meal validation, permissions, draft visibility, scheduling and unpublishing.')
}finally{await db.close()}

