# Terraform and Ansible Documentation

## 1. Overview

Terraform and Ansible were explored as part of the Task Manager DevOps project.

Terraform is used to define and provision infrastructure, while Ansible is used for configuration management and automation.

## 2. Terraform

### Purpose

Terraform is an Infrastructure as Code tool. It allows infrastructure resources to be described using configuration files.

The project includes Terraform configuration for provisioning Azure infrastructure.

### Planned Azure Infrastructure

The configuration defines resources such as:

- Azure Resource Group.
- Virtual Network.
- Subnet.
- Network Security Group.
- Network Interface.
- Linux Virtual Machine.
- SSH-based VM access.

The planned VM uses Ubuntu 24.04.

### Terraform Workflow

Initialize the working directory:

```bash
terraform init
```

Validate configuration:

```bash
terraform validate
```

Format configuration:

```bash
terraform fmt
```

Create an execution plan:

```bash
terraform plan
```

Apply the configuration:

```bash
terraform apply
```

Destroy resources created by the configuration:

```bash
terraform destroy
```

**Important:** Review the plan before applying or destroying infrastructure.

### Azure Deployment Status

The Terraform configuration was prepared and validated, and a plan was generated.

The Azure apply operation was not completed because the account required MFA reauthentication for resource management.

Therefore, the Azure infrastructure should be considered planned/configured, not successfully provisioned.

## 3. Terraform State and Security

Terraform state records the infrastructure resources managed by Terraform.

The project ignores local Terraform state and variable files through `.gitignore`.

Important files:

- `.terraform/` – local provider and module data.
- `terraform.tfstate` – Terraform state.
- `terraform.tfvars` – local variable values.
- `.terraform.lock.hcl` – provider dependency lock file.

Do not commit sensitive credentials, private keys, or secret variable values.

For team or production use, configure a secure remote state backend with appropriate access control and locking.

## 4. Ansible

### Purpose

Ansible is a configuration-management and automation tool.

It uses YAML playbooks to define tasks that can be executed on managed machines.

Ansible was installed and used through Ubuntu on WSL.

### Project Structure

```text
ansible/
├── inventory/
│   ├── hosts.ini
│   ├── hosts.ini.example
│   └── group_vars/
│       ├── all.yml
│       └── vault.yml
├── playbooks/
│   ├── conditionals-demo.yml
│   ├── error-handling-demo.yml
│   ├── facts-demo.yml
│   ├── handlers-demo.yml
│   ├── loops-demo.yml
│   ├── remote-setup.yml
│   ├── setup-server.yml
│   ├── site.yml
│   ├── tags-demo.yml
│   ├── template-demo.yml
│   └── vault-demo.yml
├── templates/
│   └── app-config.yml.j2
└── roles/
    └── common/
        └── tasks/
            └── main.yml
```

## 5. Ansible Inventory

Inventory defines the hosts Ansible manages.

The example inventory contains local and remote groups.

```ini
[local]
localhost ansible_connection=local

[remote]
task-manager-vm ansible_host=YOUR_VM_PUBLIC_IP ansible_user=ubuntu
```

The remote entry is a placeholder and must be updated with a real VM address before remote execution.

## 6. Ansible Playbooks

The project includes examples demonstrating:

- Playbooks and tasks.
- Variables.
- Handlers.
- Templates.
- Roles.
- Facts.
- Conditionals.
- Loops.
- Error handling with block, rescue, and always.
- Tags.
- Ansible Vault.

## 7. Run Ansible

From the Ansible directory in Ubuntu WSL:

```bash
cd /mnt/d/DevOps_Task_Manager/ansible
```

Run the main playbook:

```bash
ANSIBLE_ROLES_PATH=./roles ansible-playbook \
  -i inventory/hosts.ini \
  playbooks/site.yml \
  --ask-become-pass
```

Run a playbook in check mode:

```bash
ansible-playbook -i inventory/hosts.ini \
  playbooks/site.yml --check
```

Run selected tags:

```bash
ansible-playbook -i inventory/hosts.ini \
  playbooks/site.yml --tags common
```

The available tags depend on the playbook configuration.

## 8. Ansible Vault

Ansible Vault encrypts sensitive variables and configuration data.

The project contains an encrypted Vault file:

```text
inventory/group_vars/vault.yml
```

Run a playbook that uses Vault:

```bash
ansible-playbook -i inventory/hosts.ini \
  playbooks/vault-demo.yml --ask-vault-pass
```

Do not store the Vault password in Git or expose it in terminal screenshots.

## 9. Remote Configuration Management Status

Ansible was configured and exercised with local examples.

A remote inventory entry and remote setup playbook were prepared, but a remote VM was not provisioned because Azure deployment was paused.

Consequently, remote server configuration should not be described as completed.
