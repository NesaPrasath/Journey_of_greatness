document.addEventListener('DOMContentLoaded', () => {
    if(!sessionStorage.getItem('token')){
        OTPVerification()
    }
    lucide.createIcons();
});


// ==================== CONTACT FORM ====================
const MeetingForm = document.getElementById('MeetingForm');

MeetingForm.addEventListener('submit', async(e) => {
    e.preventDefault();
    // Get form data
    ShowLoader()
    const formData = {
        meeting_period: document.getElementById('datetime').value,
        meeting_name: document.getElementById('Name').value,
        meeting_link: document.getElementById('link').value
    };
    await apiHandler({endpoint:'session',onSuccess:(result)=>{
        HideLoader()
        ShowPopUp("Session Created Successfully")
    },onFail:(result)=>{
        HideLoader()
        if(result.message=="Token not active"){
            OTPVerification()
        }else{
            ShowPopUp(result.message)
        }
    },method:"POST",data:formData,headers:{authorization:sessionStorage.getItem('token')}})
    // Reset form
    MeetingForm.reset();
});

const ShowPopUp=function (message){
    const wrapper=document.querySelector('.popup_wrapper')
    const popup=document.querySelector('.popup')
    const popupcntx=document.querySelector('.popup-content')
    document.getElementById('send-otp').style.display='none'
    document.getElementById('close-pop').style.display='block'
    popupcntx.textContent=message
    popup.style.display='block'
    wrapper.style.display='flex';
}

const ClosePopup=document.getElementById("close-pop")

ClosePopup.addEventListener('click',(e)=>{
    const wrapper=document.querySelector('.popup_wrapper')
    const popup=document.querySelector('.popup-content')
    wrapper.style.display='none';
    popup.textContent=''
})

const OTPVerification=function (){
    const wrapper=document.querySelector('.popup_wrapper')
    const popup=document.querySelector('.popup-content')
    popup.textContent='Your are not Verified.To be Verified click SendOTP.'
    wrapper.style.display='flex';
    document.getElementById('send-otp').style.display='block'
    document.getElementById('close-pop').style.display='none'
}

// ==================== VERIFY OTP ====================

const VerifyOTP=document.getElementById('verify-otp')

VerifyOTP.addEventListener('click',async (e)=>{
    const otp=document.getElementById('otp').value
    const alert=document.getElementById('otp-alert')
    if(!otp){
        alert.textContent='OTP cannot be empty'
        alert.style.color='red'
        alert.style.display='block'
        return false;
    }
    ShowLoader()
    await apiHandler({endpoint:'verify-otp',onSuccess:(result)=>{
        HideLoader()
        VerifyOTP.setAttribute('disabled','disabled')
        sessionStorage.setItem('token',result.token)
        const otpwrapper=document.querySelector('.otp_popup_wrapper')
        const otpopup=document.querySelector('.otp-content')
        document.getElementById('otp-alert').style.color='green'
        document.getElementById('otp-alert').display='block'
        document.getElementById('otp-alert').textContent="OTP Verified Successfully"
        setTimeout(()=>{
            otpwrapper.style.display='none';
        },'750')
    },onFail:(result)=>{
        HideLoader()
        if(result.message=="Invalid OTP"){
            document.getElementById('otp-alert').style.color='red'
            document.getElementById('otp-alert').display='block'
            document.getElementById('otp-alert').textContent=result.message
        }
        else if(result.message=="OTP expired"){
            document.getElementById('otp-alert').style.color='red'
            document.getElementById('otp-alert').display='block'
            document.getElementById('otp-alert').textContent="OTP Expired.Click Send OTP to Verify."
            setTimeout(()=>{
                otpwrapper.style.display='none';
                OTPVerification()
            },'750')
        }
        else{
            const otpwrapper=document.querySelector('.otp_popup_wrapper')
            otpwrapper.style.display='none';
            ShowPopUp("Somethig Went Wrong!")
        }
    },method:"POST",data:{
        "id":sessionStorage.getItem("otp-id"),
        "otp":otp
    }})
    const formData = {
        id:sessionStorage.getItem('id'),
        otp:otp
    };
})

function SuccessOTP(){
    const alert=document.getElementById('otp-alert')
    alert.textContent='OTP Verified Successfully'
    alert.style.color='green'
    alert.style.display='block'
}

function InvalidOTP(err){
    const alert=document.getElementById('otp-alert')
    alert.textContent="Invalid OTP"
    alert.style.color='red'
    alert.style.display='block'
}

const SendOTP=document.getElementById('send-otp')

SendOTP.addEventListener('click',async(e)=>{
    const wrapper=document.querySelector('.popup_wrapper')
    const popup=document.querySelector('.popup-content')
    wrapper.style.display='none';
    popup.textContent=''
    ShowLoader()
    await apiHandler({endpoint:'generate-otp',onSuccess:(result)=>{
        sessionStorage.setItem("otp-id",result.id)
        HideLoader()
        const otpwrapper=document.querySelector('.otp_popup_wrapper')
        const otpopup=document.querySelector('.otp-content')
        otpwrapper.style.display='flex';
    },onFail:()=>{
        HideLoader()
        ShowPopUp("Somethig Went Wrong!")
    },method:"POST",data:{}})
})

function ShowLoader(){    
    const wrapper=document.querySelector('.popup_wrapper')
    const popup=document.querySelector('.popup')
    const loader=document.querySelector('.loader')
    wrapper.style.display='flex'
    popup.style.display='none'
    loader.style.display='block'

}

function HideLoader(){
    const wrapper=document.querySelector('.popup_wrapper')
    const loader=document.querySelector('.loader')
    loader.style.display='none'
    wrapper.style.display='none';
}