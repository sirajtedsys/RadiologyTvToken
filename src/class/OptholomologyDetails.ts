import { ICDSel } from "./ICDsel";

export class OptholmologyDetails{
    EmrDocId:string | null = null;
  PatiId:string | null = null;
  CreateUser:string | null = null;
  RetinoOdSph:string | null = null;
  RetiniOdDycl:string | null = null;
  RetinoOdAxis:string | null = null;
  RetinoOdMethod:string | null = null;
  RetinoOsSph:string | null = null;
  RetiniOsDycl:string | null = null;
  RetinoOsAxis:string | null = null;   
  RetinoOsMethod:string | null = null;//no form given
  RefraOdSph:string | null = null;
  RefraOdDycl:string | null = null;
  RefraOdAxis:string | null = null;
  RefraOdAdd:string | null = null;
  RefraOdMethod:string | null = null;
  RefraOsSph:string | null = null;
  RefraOsDycl:string | null = null;
  RefraOsAxis:string | null = null;
  RefraOsAdd:string | null = null;
  RefraOsOptom:string | null = null;
  OdUcdva:string | null = null;
  OdBcdva:string | null = null;
  OdUcnva:string | null = null;
  OdBcnva:string | null = null;
  OsUcdva:string | null = null;
  OsBcdva:string | null = null;
  OsUcnva:string | null = null;
  OsBcnva:string | null = null;
  PrevOdSph:string | null = null;
  PrevOdDcyl:string | null = null;
  PrevOdAxis:string | null = null;
  PrevOdDv:string | null = null;
  PrevOdNv:string | null = null;
  PrevOdType:string | null = null;
  PrevOdDuration:string | null = null;
  PrevOsSph:string | null = null;
  PrevOsDcyl:string | null = null;
  PrevOsAxis:string | null = null;
  PrevOsDv:string | null = null;
  PrevOsNv:string | null = null;
  IopMethod:string | null = null;
  IpoOd:string | null = null;
  IopOs:string | null = null;
  PachyMethod:string | null = null;
  PachyOd:string | null = null;
  PachyOs:string | null = null;
  ColorOdTest:string | null = null;
  CocolorOdResult:string | null = null;
  ColorOsTest:string | null = null;
  CocolorOsResult:string | null = null;
  SensoryTest:string | null = null;
  SensoryCorrection:string | null = null;
  SensoryDist:string | null = null;
  SensoryNear:string | null = null;
  ExopBase:string | null = null;
  ExopOd:string | null = null;
  ExopOs:string | null = null;
  OdEomwork1:string | null = null;
  OdEomwork2:string | null = null;
  OdEomwork3:string | null = null;
  OdEomwork4:string | null = null;
  OdEomwork5:string | null = null;
  OdEomwork6:string | null = null;
  OdEomwork7:string | null = null;
  OdEomwork8:string | null = null;
  OsEomwork1:string | null = null;
  OsEomwork2:string | null = null;
  OsEomwork3:string | null = null;
  OsEomwork4:string | null = null;
  OsEomwork5:string | null = null;
  OsEomwork6:string | null = null;
  OsEomwork7:string | null = null;
  OsEomwork8:string | null = null;
  OrthoSc: string = 'N';
  OrthoCc: string = 'N';
  AlignWithout:string | null = null;
  AlignWith:string | null = null;
  OdEyelid:string | null = null;
  OdConju:string | null = null;
  OdSclera:string | null = null;
  OdCornea:string | null = null;
  OdChamber:string | null = null;
  OsEyelid:string | null = null;
  OsConju:string | null = null;
  OsSclera:string | null = null;
  OsCornea:string | null = null;
  OsChamber:string | null = null;
  OdGonio1:string | null = null;
  OdGonio2:string | null = null;
  OdGonio3:string | null = null;
  OdGonio4:string | null = null;
  OdGonio5:string | null = null;
  OsGonio1:string | null = null;
  OsGonio2:string | null = null;
  OsGonio3:string | null = null;
  OsGonio4:string | null = null;
  OsGonio5:string | null = null;
  OdIris:string | null = null;
  OdPupil:string | null = null;
  OdLens:string | null = null;
  OdPupilDial:string | null = null;
  OsIris:string | null = null;
  OsPupil:string | null = null;
  OsLens:string | null = null;
  OsPupilDial:string | null = null;
  OdNerve:string | null = null;
  OdVitreous:string | null = null;
  OdRetina:string | null = null;
  OdMacula:string | null = null;
  OdPriphery:string | null = null;
  OsNerve:string | null = null;
  OsVitreous:string | null = null;
  OsRetina:string | null = null;
  OsMacula:string | null = null;
  OsPriphery: string | null = null ;
  Diagnosis:string | null = null;
  TreatmentPlan:string | null = null;  
  P_ORTHO_SCOS: string | null = null ;
  P_ORTHO_CCOD:string | null = null;
  P_PREV_OD_ADD:string | null = null;  
  P_PREV_OS_ADD: string | null = null ;
  P_REFRA_OD_NOTES:string | null = null;
  IcdList:ICDSel[]=[]
//   RetVal: number = 0;
hasValue(): boolean {
    const excludedFields = ['EmrDocId', 'PatiId'];
    return Object.entries(this).some(([key, value]) => {
      return !excludedFields.includes(key) && value !== null && value !== '' && value !== 'N';
    });

    
  }

  clearValues(): void {
    const excludedFields = ['EmrDocId', 'PatiId'];
    Object.entries(this).forEach(([key, value]) => {
      if (!excludedFields.includes(key)) {
        (this as any)[key] = null; // Use 'any' to bypass the typing and assign null
      }
    });
  }
}










