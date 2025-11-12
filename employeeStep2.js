import { LightningElement,api } from 'lwc';

export default class EmployeeStep2 extends LightningElement {
    @api data;
    handleChange(event){
        this.dispatchEvent(new CustomEvent('valuechange',{detail:{
            field:event.target.name,
            value:event.target.value}
        }));
    }
    connectedCallback() {
    console.log('Step1 data received:', JSON.stringify(this.data));
}

}