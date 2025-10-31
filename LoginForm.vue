<template>
	<UCard class="w-full max-w-xl px-10 pt-10">
		<UAuthForm
			:fields="loginFormStore.formFields"
			:validate="loginFormStore.FormValidation"
			:loading="loginFormStore.isSubmitLoading"
			:ui="{
				base: 'text-center',
				footer: 'flex',
				wrapper: 'w-full max-w-md space-y-6',
				default: {
					submitButton: {
						label: i18n.t('ValidationMessages.Login')
					}
				}
			}"
			@submit="loginFormStore.OnLogin"
		>
			<template #icon>
				<AQTechLogo width="250" custom-class="mx-auto" />
			</template>
  
			<template #validation>
				<UAlert
					v-if="loginFormStore.showErrorMessage"
					color="error"
					icon="i-mdi-alert-circle"
					:title="loginFormStore.errorTitle"
					:description="loginFormStore.errorMessage"
				/>
			</template>
  
			<template #footer>
				<div class="flex flex-wrap gap-20">
					<img src="~/assets/images/p&d.png" alt="Logomarca do P&D Aneel" class="mt-1 h-16 mx-auto">
					<AurenLogo :width="'200px'" alt="Logomarca Auren" />
				</div>
			</template>
		</UAuthForm>
	</UCard>
</template>
  
<script setup>
import AQTechLogo from "~/components/logos/AQTechLogo.vue";
import { useLoginForm } from "../store/login-form/LoginFormStore";

const i18n = useI18n();

const loginFormStore = useLoginForm();

</script>