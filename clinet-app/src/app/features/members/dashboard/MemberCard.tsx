import {
  Box, Button, Card, CardActions, CardContent, CardHeader,
  Chip, Grid, Table, TableBody, TableCell,
  TableHead, TableRow, Typography, Collapse, IconButton,
  Paper, List, ListItem, ListItemIcon, ListItemText, Divider
} from "@mui/material";
import { Delete as DeleteIcon, ExpandMore, ExpandLess, LocationOn } from "@mui/icons-material";
import { useNavigate, Link as RouterLink } from "react-router-dom";
//import { Member } from "../../../lib/types";
import { format } from "date-fns";
import { useEffect, useState } from "react";
import type { Member } from "../../../lib/types";
import { useStore } from "../../../stores/store";

//import { useStore } from "../../../app/stores/store";

type Props = {
  member: Member;
  onDeleteClick?: () => void;
};

export default function MemberCard({ member, onDeleteClick }: Props) {
  const addresses = member.addresses ?? [];
  const navigate = useNavigate();
  const store = useStore();
  const { memberStore } = store;
  const { loadMember, setEditMode } = memberStore;
  
  // State for expand/collapse
  const [showFamilyMembers, setShowFamilyMembers] = useState(false);
  const [showPaymentDetails, setShowPaymentDetails] = useState(false);

  useEffect(() => {
    if (member?.id) {
      setEditMode(true);
      loadMember(member.id);
    } else {
      setEditMode(false);
    }
  }, [member?.id, loadMember, setEditMode]);

  const navigateList = () => navigate('/memberList');

  const handleDetailsClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    const memberId = event.currentTarget.getAttribute('data-member-id');
    if (memberId) {
      navigate(`/edit/${memberId}`);
    }
  };

  const formatSafeDate = (dateString?: string) => {
    if (!dateString) return 'N/A';
    const d = new Date(dateString);
    return !isNaN(d.getTime()) ? format(d, 'dd MMM yyyy') : 'N/A';
  };

  const formatCurrency = (amount?: number) => {
    if (amount == null) return 'N/A';
    return amount.toLocaleString('en-US', { style: 'currency', currency: 'USD' });
  };

  const formatAddressLine = (address?: NonNullable<Member['addresses']>[number]) => {
    if (!address) return 'N/A';
    const main = [address.street, address.city, address.state].filter(Boolean).join(', ');
    const zip = address.zipCode ? ` ${address.zipCode}` : '';
    const country = address.country ? `, ${address.country}` : '';
    return `${main}${zip}${country}`.trim() || 'N/A';
  };

  return (
    <Grid container justifyContent="center" mt={10}>
      <Grid>
        <Card sx={{ borderRadius: 3, backgroundColor: '#f5f5f5' }}>
          <CardHeader
            title={
              <Typography variant="h4" sx={{ textTransform: 'uppercase' }}>
                {member.firstName} {member.lastName}
              </Typography>
            }
            sx={{
              backgroundColor: '#006663',
              color: 'white',
              borderTopLeftRadius: 12,
              borderTopRightRadius: 12,
            }}
          />

          <CardContent>
            <Typography mb={2} variant="h6"><strong>Email:</strong> {member.email}</Typography>
            <Typography mb={2} variant="h6"><strong>Phone:</strong> {member.phoneNumber}</Typography>
            <Box mb={3}>
              <Typography variant="h6" sx={{ fontWeight: 'bold', color: '#006663', mb: 1 }}>
                Addresses
              </Typography>
              {addresses.length > 0 ? (
                <Paper variant="outlined" sx={{ borderRadius: 2 }}>
