import { RouterModule, Routes } from '@angular/router';
import { About } from './about/about';
import { Customized } from './customized/customized';
import { BlogComponent } from './blog/blog.component';
import { Contact } from './contact/contact';
import { ProductComponent } from './product/product';
import { View } from './view/view';
import { Reading } from './reading/reading';
import { Read } from './read/read';
import { Continue } from './continue/continue';
import { Cont } from './cont/cont';
import { Decore } from './decore/decore';
import { Wall } from './wall/wall';
import { Home } from '../home/home';
import { Kitchen } from './kitchen/kitchen';
import { Bathroom } from './bathroom/bathroom';
import { Living } from './living/living';
import { Balcony } from './balcony/balcony';
import { BedroomComponent } from './bedroom/bedroom';
import { Login } from './login/login';
import { Kidsroom } from './kidsroom/kidsroom';
import { Marble } from './marble/marble';
import { Wooden } from './wooden/wooden';
import { Mini } from './mini/mini'; 
import { Minima } from './minima/minima';
import { Luxury } from './luxury/luxury';
import { Boho } from './boho/boho';
import { View1 } from './view1/view1';
import { View2 } from './view2/view2';
import { AuthGuard } from './auth-guard';
import { LightingComponent } from './lighting/lighting';
import { From } from './from/from';
import { Company } from './company/company';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
 { path: 'home', component: Home },
  { path: 'about', component: About },
  { path: 'customized', component: Customized },
  { path: 'blog', component: BlogComponent },
  { path: 'contact', component: Contact },
  { path: 'product', component: ProductComponent  },
  {path:'view',component:View},
  {path:'reading',component:Reading},
  {path:'read',component:Read},
  {path:'continue',component:Continue},
  {path:'cont',component:Cont},
  {path:'lighting',component:LightingComponent},
  {path:'decore',component:Decore},
  {path:'wall',component:Wall},
  {path:'kitchen',component:Kitchen},
  {path:'bathroom',component:Bathroom},
 {path:'bedroom',component:BedroomComponent },
{path:'living',component:Living},
{path:'balcony',component:Balcony},
{path:'login',component:Login},
{path:'kidsroom',component:Kidsroom},
{path:'marble',component:Marble},
{path:'wooden',component:Wooden},
{path:'mini',component:Mini},
{path:'minima',component:Minima},
{path:'luxury',component:Luxury},
{path:'boho',component:Boho},
{path:'view1',component:View1},
{path:'view2',component:View2},
{path:'from',component:From,canActivate:[AuthGuard]},
{path:'company',component:Company},


];


