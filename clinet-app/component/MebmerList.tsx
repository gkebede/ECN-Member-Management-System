                                <TableHead>
                                  <TableRow>
                                    <TableCell>Number of Event</TableCell>
                                    <TableCell>Incident Date</TableCell>
                                    <TableCell>Payment Amount</TableCell>
                                    <TableCell>Date of Payment</TableCell>
                                    <TableCell>Payment Slips</TableCell>
                                  </TableRow>
                                </TableHead>
                                <TableBody>
                                  {member.payments && member.payments.length > 0 ? (
                                    member.payments.map((payment, idx) => (
                                      <TableRow key={idx}>
                                        <TableCell>
                                          {member.incidents && member.incidents[idx] 
                                            ? member.incidents[idx].eventNumber 
                                            : member.incidents && member.incidents.length > 0
                                            ? member.incidents[0].eventNumber
                                            : "N/A"}
                                        </TableCell>
                                        <TableCell>
                                          {member.incidents && member.incidents[idx] && member.incidents[idx].incidentDate
                                            ? formatSafeDate(member.incidents[idx].incidentDate)
                                            : member.incidents && member.incidents[idx] && member.incidents[idx].paymentDate
                                            ? formatSafeDate(member.incidents[idx].paymentDate)
                                            : member.incidents && member.incidents.length > 0
                                            ? formatSafeDate(member.incidents[0].incidentDate || member.incidents[0].paymentDate)
                                            : "N/A"}
                                        </TableCell>
                                        <TableCell>
                                          {formatCurrency(payment.paymentAmount)}
                                        </TableCell>
                                        <TableCell>
                                          {formatSafeDate(payment.paymentDate)}
                                        </TableCell>
                                        <TableCell>
                                          {(() => {
                                            const files = member.memberFiles ?? [];
                                            const paymentId = payment.id;
                                            const matchedFile = paymentId
                                              ? files.find(f => f.paymentId === paymentId)
                                              : undefined;
                                            const fallbackFile = files[idx] && files[idx].base64FileData?.trim()
                                              ? files[idx]
                                              : files.find(f => f.base64FileData && f.base64FileData.trim() !== '');
                                            const file = matchedFile || fallbackFile;

                                            if (!file) return "N/A";

                                            return (
                                              <div style={{ marginBottom: "5px" }}>
                                                <RouterLink
                                                  to={`/memberList/recipts/${file.id}`}
                                                  style={{
                                                    textDecoration: "none",
                                                    color: "#007bff",
                                                    cursor: "pointer",
                                                  }}
                                                >
                                                  {file.fileName || "Receipt"}
                                                </RouterLink>
                                              </div>
                                            );
                                          })()}
                                        </TableCell>
                                      </TableRow>
                                    ))
                                  ) : (
                                    <TableRow>
                                      <TableCell colSpan={5} align="center">
                                        No payment information available
                                      </TableCell>
                                    </TableRow>
                                  )}
                                </TableBody>
                              </Table>
                            </Box>
                          </Collapse>
                        </TableCell>
                      </TableRow>
                    </React.Fragment>
                  ))}
                </TableBody>
              </Table>

              <Box>
                <Button variant="contained" color="primary" onClick={handleNavigateHome}
                  sx={{ width: '15%', letterSpacing: '5px', mb: 2, mt: 2, ml: 2, fontSize: '1.5rem', backgroundColor: '#1976d2', color: 'white', '&:hover': { backgroundColor: '#115293' } }}>
                  Home
                </Button>

                <TablePagination
                  sx={{ display: 'flex', float: 'right', mb: 2, mt: 2, ml: 2, fontSize: '1.5rem' }}
                  component="div"
                  count={searchedMembers.length}
                  page={page}
                  onPageChange={handleChangePage}
                  rowsPerPage={rowsPerPage}
                  onRowsPerPageChange={handleChangeRowsPerPage}
                  rowsPerPageOptions={[5, 10, 25]}
                  labelRowsPerPage="Rows per page"
                />
              </Box>
            </TableContainer>
          )}
        </>
      )}
    </Container>
  );
}

const ObservedMemberList = observer(MemberList);
export default ObservedMemberList;
