import { LightningElement, track, api} from 'lwc';
import submitEmployee from '@salesforce/apex/EmployeeWizardController.submitEmployee';

export default class EmployeeFormCreation extends LightningElement {
    @track currentStep=1;


employeeData={firstName:'',
    lastName:'',
    email:'',
    designation:'',
    department:''};
    handleValueChange(event){
        const {field,value}=event.detail;
        this.employeeData[field]=value;
    }
    next(){
        this.currentStep++;
    
    }
    previous(){
        this.currentStep--;
    }
    handleSubmit(){
        submitEmployee({emp:this.employeeData})
        .then(()=>{
            alert('Employee Created Successfully');
        })
        .catch(err=>{
            console.error(err);
        });
    }
    get showStep1(){
        return this.currentStep===1;}
        get showStep2(){
        


        return this.currentStep===2;}
        get showStep3(){

        return this.currentStep===3;
    }
}
    