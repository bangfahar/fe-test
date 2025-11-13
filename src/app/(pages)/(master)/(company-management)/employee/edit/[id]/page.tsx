"use client";
import { UpsertEmployeeRequest } from "@/models/request/master/company_request";
import {
  Button,
  Col,
  Flex,
  Form,
  FormProps,
  Input,
  Radio,
  Row,
  Select,
  Spin,
} from "antd";
import React, { useCallback, useEffect, useRef, useState } from "react";
import color from "@/assets/sass/modules/colors.module.scss";
import { useDispatch, useSelector } from "react-redux";
import { FindDataRequest } from "@/models/request/basic_request";
import { CompanyUseCase } from "@/modules/master/usecases/company_usecase";
import {
  CompanyResponse,
  BranchResponse,
  DepartmentResponse,
  CompanyPositionResponse,
  EmployeeResponse,
} from "@/models/response/master/company_response";
import { LocationUseCase } from "@/modules/master/usecases/location_usease";
import { CityResponse } from "@/models/response/master/location_response";
import { useRouter } from "next/navigation";
import { useAppSelector } from "@/redux/store";
import { UseReadyOnlyField } from "@/shared/utils/readonly-field";
import { ModuleEnum } from "@/shared/roles/role";
import { UniversalUseCase } from "@/modules/union/usecases/uni_usecases";
import { debounce } from "lodash";
import { useIsMobile } from "@/shared/hooks/use_responsive";

const { Option } = Select;
const { TextArea } = Input;

interface EditEmployeeProps {
  params: { id: string };
}

export type OptionProps = {
  label: string;
  value: string;
};

const debounceTimeout = 800;
export default function EditEmployee({ params }: EditEmployeeProps) {
  const isMobile = useIsMobile();
  const [form] = Form.useForm();
  // const dispatch = useDispatch();
  // const { readOnlyField } = useAppSelector((state) => state.utilsSlice);

  const router = useRouter();
  // const { employee } = useAppSelector((state) => state.companySlice);

  // const [companies, setCompanies] = React.useState<OptionProps[]>([]);
  // const [departments, setDepartments] = React.useState<DepartmentResponse[]>(
  //   []
  // );
  // const [branches, setBranches] = React.useState<BranchResponse[]>([]);
  // const [companyPositions, setCompanyPositions] = React.useState<
  //   CompanyPositionResponse[]
  // >([]);
  // const { cities } = useSelector((state: any) => state.locationSlice);
  // const [search, setSearch] = useState("");
  // const [isFetching, setIsFetching] = useState(false);
  const [request, setRequest] = useState<UpsertEmployeeRequest>({
    name: "",
    code: "",
  });

  // const getEmployeeDetail = useCallback(() => {
  //   CompanyUseCase.GetEmployeeDetail(params.id, dispatch);
  // }, [params.id, dispatch]);

  // const EditEmployee: FormProps<UpsertEmployeeRequest>["onFinish"] = (
  //   value
  // ) => {
  //   CompanyUseCase.UpdateEmployee(params.id, value, dispatch).then(() => {
  //     router.push("/employee");
  //   });
  // };

  // const getAllCities = useCallback(() => {
  //   const request: FindDataRequest = {
  //     search: search,
  //     page: 1,
  //     limit: 50,
  //   };

  //   LocationUseCase.GetAllCities(request, dispatch);
  // }, [search, dispatch]);

  // const Companies = React.useCallback(async () => {
  //   const result = (
  //     await UniversalUseCase.HandleOptionData(
  //       {
  //         moduleName: ModuleEnum.CompanyModule,
  //         pathApi: "findCompany",
  //         p: 1,
  //         l: 1000,
  //       },
  //       dispatch
  //     )
  //   ).map((el: CompanyResponse | Record<string, unknown>) => ({
  //     label: el.nama_company,
  //     value: el.id,
  //   })) as unknown as OptionProps[];
  //   setCompanies(result);
  // }, [dispatch]);

  // const Departments = React.useCallback(
  //   async (params: { company_id?: string }) => {
  //     const result = await CompanyUseCase.GetAllDepartments(
  //       { company_id: params.company_id, page: 1, limit: 100 },
  //       dispatch
  //     );
  //     setDepartments(result);
  //   },
  //   [dispatch]
  // );

  // const CompanyPositions = React.useCallback(
  //   async (params: { company_id?: string }) => {
  //     const result = await CompanyUseCase.GetCompanyPositions(
  //       { company_id: params.company_id, page: 1, limit: 100 },
  //       dispatch
  //     );
  //     setCompanyPositions(result);
  //   },
  //   [dispatch]
  // );

  // const BranchCompany = React.useCallback(
  //   async (params: { company_id?: string }) => {
  //     const result = await CompanyUseCase.GetAllBranches(
  //       { company_id: params.company_id, page: 1, limit: 100 },
  //       dispatch
  //     );
  //     setBranches(result);
  //   },
  //   [dispatch]
  // );

  // const optionsDepartment = React.useMemo(() => {
  //   if (!departments) return [];

  //   return departments.map((val) => {
  //     return { value: val.id, label: val.departement_name };
  //   });
  // }, [departments]);

  // const optionsCompanyPosition = React.useMemo(() => {
  //   if (!companyPositions) return [];

  //   return companyPositions.map((val) => ({
  //     value: val.id,
  //     label: val.company_position_name,
  //   }));
  // }, [companyPositions]);

  // const optionsBranch = React.useMemo(() => {
  //   if (!branches) return [];
  //   return branches.map((val) => ({
  //     value: val.id,
  //     label: val.branch_name,
  //   }));
  // }, [branches]);

  // useEffect(() => {
  //   getEmployeeDetail();
  //   Companies();
  //   getAllCities();
  // }, [getEmployeeDetail, getAllCities, Companies]);

  // useEffect(() => {
  //   if (employee) {
  //     form.setFieldsValue({
  //       ...employee,
  //       name: employee.nama_karyawan,
  //       employee_code: employee.code_karyawan ?? null,
  //     });

  //     // if (employee.company_id) {
  //     //   BranchCompany({ company_id: employee.company_id });
  //     //   Departments({ company_id: employee.company_id });
  //     //   CompanyPositions({ company_id: employee.company_id });
  //     // }
  //   }
  // }, [form, employee, BranchCompany, Departments, CompanyPositions]);

  // const { readOnlyFieldModule, handlePlaceHolderField, handleReadOnlyField } =
  //   UseReadyOnlyField({
  //     moduleName: ModuleEnum.EmployeeModule,
  //     readOnlyField,
  //   });

  // const handleChangeCompany = (value: string) => {
  //   Departments({ company_id: value });
  //   CompanyPositions({ company_id: value });
  //   BranchCompany({ company_id: value });

  //   form.setFieldsValue({
  //     branch_id: undefined,
  //     departement_id: undefined,
  //     company_position_id: undefined,
  //   });
  // };

  return (
    <>
      <Form
        onFinish={EditEmployee}
        form={form}
        layout="vertical"
        autoComplete="off"
      >
        <div className="form-section">
          <div className="form-section-heading">
            <h2>Employee Information</h2>
            <span>Please fill out the form completely</span>
          </div>
          <div className="form-section-body">
            <Row gutter={[16, 16]}>
              <Col span={isMobile ? 24 : 8}>
                <Form.Item
                  name="employee_code"
                  initialValue={null}
                  required
                  rules={[
                    {
                      pattern: /[a-zA-Z0-9-]/g,
                      message: "Must be Alphabet and Numeric character",
                    },
                  ]}
                  label="Employee Code"
                >
                  <Input
                    size="large"
                    maxLength={30}
                    onChange={(e) =>
                      setRequest({ ...request, code: e.target.value })
                    }
                  />
                </Form.Item>
              </Col>
              <Col span={isMobile ? 24 : 8}>
                <Form.Item
                  name="name"
                  rules={[
                    {
                      pattern: /[a-zA-Z0-9]/g,
                      message: "Must be Alphabet and Numeric character",
                    },
                  ]}
                  required
                  label="Employee Name"
                >
                  <Input
                    size="large"
                    maxLength={100}
                    onChange={(e) =>
                      setRequest({ ...request, name: e.target.value })
                    }
                  />
                </Form.Item>
              </Col>
            </Row>
          </div>
        </div>

        <div className="action-button">
          <div className="cancel-btn">
            <Button
              style={{
                width: isMobile ? "150px" : "240px",
              }}
              onClick={() => router.back()}
              size="large"
            >
              Cancel
            </Button>
          </div>
          <div className="submit-btn">
            <Button
              style={{
                width: isMobile ? "150px" : "240px",
              }}
              htmlType="submit"
              size="large"
            >
              Save
            </Button>
          </div>
        </div>
      </Form>
    </>
  );
}
