import { Hono } from 'hono'
import { pageLayout, baseHead, navbar, footer, floatingCTA, sectionCTA, trackingScript, LP_DATA } from '../layout'
import { homePage } from './home'
import { lp01Page } from './lp-tofu'
import { lp07Page } from './lp-mofu'
import { lp14Page } from './lp-bofu'
import { lp18Page } from './lp-post'

type Bindings = { DB: D1Database }

export const pageRoutes = new Hono<{ Bindings: Bindings }>()

// Home page - funnel hub
pageRoutes.get('/', (c) => c.html(homePage()))

// TOFU pages
pageRoutes.get('/lp01', (c) => c.html(lp01Page('lp01')))
pageRoutes.get('/lp02', (c) => c.html(lp01Page('lp02')))
pageRoutes.get('/lp03', (c) => c.html(lp01Page('lp03')))
pageRoutes.get('/lp04', (c) => c.html(lp01Page('lp04')))
pageRoutes.get('/lp05', (c) => c.html(lp01Page('lp05')))
pageRoutes.get('/lp06', (c) => c.html(lp01Page('lp06')))

// MOFU pages
pageRoutes.get('/lp07', (c) => c.html(lp07Page('lp07')))
pageRoutes.get('/lp08', (c) => c.html(lp07Page('lp08')))
pageRoutes.get('/lp09', (c) => c.html(lp07Page('lp09')))
pageRoutes.get('/lp10', (c) => c.html(lp07Page('lp10')))
pageRoutes.get('/lp11', (c) => c.html(lp07Page('lp11')))
pageRoutes.get('/lp12', (c) => c.html(lp07Page('lp12')))
pageRoutes.get('/lp13', (c) => c.html(lp07Page('lp13')))

// BOFU pages
pageRoutes.get('/lp14', (c) => c.html(lp14Page('lp14')))
pageRoutes.get('/lp15', (c) => c.html(lp14Page('lp15')))
pageRoutes.get('/lp16', (c) => c.html(lp14Page('lp16')))
pageRoutes.get('/lp17', (c) => c.html(lp14Page('lp17')))

// POST-FUNNEL pages
pageRoutes.get('/lp18', (c) => c.html(lp18Page('lp18')))
pageRoutes.get('/lp19', (c) => c.html(lp18Page('lp19')))
pageRoutes.get('/lp20', (c) => c.html(lp18Page('lp20')))