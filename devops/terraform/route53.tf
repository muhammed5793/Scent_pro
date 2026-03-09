# Create a Public Hosted Zone in Route 53
resource "aws_route53_zone" "main" {
  name = var.domain_name

  tags = {
    Environment = "production"
    Project     = "aura"
  }
}

# Deploy External-DNS to automatically create Route 53 records based on K8s Ingress
resource "helm_release" "external_dns" {
  name       = "external-dns"
  repository = "https://kubernetes-sigs.github.io/external-dns/"
  chart      = "external-dns"
  namespace  = "kube-system"

  set {
    name  = "provider"
    value = "aws"
  }

  set {
    name  = "aws.zoneType"
    value = "public"
  }

  set {
    name  = "domainFilters[0]"
    value = var.domain_name
  }

  set {
    name  = "txtOwnerId"
    value = module.eks.cluster_name
  }

  # In a production environment, you attach an IAM Role for Service Accounts (IRSA)
  # to allow external-dns to update Route 53. For simplicity, we ensure it runs
  # on a node with policies or explicitly grant it.
  set {
    name  = "serviceAccount.create"
    value = "true"
  }
  
  depends_on = [module.eks, aws_route53_zone.main]
}
