variable "location" {
  description = "Azure region for deployment"
  type        = string
  default     = "indiasouthcentral"
}

variable "resource_group_name" {
  description = "Name of the Azure resource group"
  type        = string
  default     = "rg-task-manager-devops"
}

variable "vm_name" {
  description = "Name of the Ubuntu virtual machine"
  type        = string
  default     = "vm-task-manager"
}

variable "vm_size" {
  description = "Azure VM size"
  type        = string
  default     = "Standard_B2ms"
}

variable "admin_username" {
  description = "Linux administrator username"
  type        = string
  default     = "azureuser"
}

variable "ssh_public_key_path" {
  description = "Path to the SSH public key"
  type        = string
  default     = "C:/Users/srush/.ssh/task-manager-azure.pub"
}

variable "admin_source_ip" {
  description = "Public IP allowed to connect through SSH"
  type        = string
  sensitive   = true
}
