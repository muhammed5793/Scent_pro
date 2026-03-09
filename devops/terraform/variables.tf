variable "aws_region" {
  default = "us-east-1"
}

variable "cluster_name" {
  default = "aura-fragrance-eks"
}

variable "db_password" {
  description = "Password for the RDS instance"
  type        = string
  sensitive   = true
}

variable "domain_name" {
  description = "The root domain name for the application (e.g., example.com)"
  default     = "aurafragrance.com"
}
