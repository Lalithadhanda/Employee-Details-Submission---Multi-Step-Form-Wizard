import { LightningElement, api } from 'lwc';

export default class EmployeeStep1 extends LightningElement {
    @api data;

    handleChange(event) {
        this.dispatchEvent(
            new CustomEvent('valuechange', {
                detail: { field: event.target.name, value: event.target.value }
            })
        );
    }
}