import { Injectable } from "@nestjs/common";
type CallRecord = {id:string;contactName:string;phoneNumber:string;direction:"inbound"|"outbound";status:"answered"|"missed";durationSeconds:number;createdAt:string};
/** Demo-only in-memory records. Replace with tenant-scoped database queries before real use. */
@Injectable()
export class CallsService {
 private readonly records: CallRecord[] = [
  {id:"demo_01",contactName:"Aarav Sharma",phoneNumber:"+919876543210",direction:"inbound",status:"answered",durationSeconds:272,createdAt:new Date().toISOString()},
  {id:"demo_02",contactName:"Priya Mehta",phoneNumber:"+919988766554",direction:"outbound",status:"answered",durationSeconds:138,createdAt:new Date().toISOString()},
  {id:"demo_03",contactName:"Rahul Verma",phoneNumber:"+919123456780",direction:"inbound",status:"missed",durationSeconds:0,createdAt:new Date().toISOString()}
 ];
 list(limit=10) { const safe=Number.isFinite(limit)?Math.min(Math.max(Math.trunc(limit),1),100):10; return {data:this.records.slice(0,safe),meta:{total:this.records.length,limit:safe,sample:true}}; }
}
