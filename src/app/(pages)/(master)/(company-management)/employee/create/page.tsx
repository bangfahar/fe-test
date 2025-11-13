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
} from "antd";
import React, { useCallback, useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { FindDataRequest } from "@/models/request/basic_request";
import { CompanyUseCase } from "@/modules/master/usecases/company_usecase";
import {
  CompanyResponse,
  BranchResponse,
  DepartmentResponse,
  CompanyPositionResponse,
} from "@/models/response/master/company_response";
import { LocationUseCase } from "@/modules/master/usecases/location_usease";
import { CityResponse } from "@/models/response/master/location_response";
import { useRouter } from "next/navigation";
import { useAppSelector } from "@/redux/store";
import { UseReadyOnlyField } from "@/shared/utils/readonly-field";
import { ModuleEnum } from "@/shared/roles/role";
import { useForm } from "antd/es/form/Form";
import { UniversalUseCase } from "@/modules/union/usecases/uni_usecases";
import { useIsMobile } from "@/shared/hooks/use_responsive";
const { Option } = Select;
const { TextArea } = Input;

export default function CreateEmployee() {
  const dispatch = useDispatch();
  const isMobile = useIsMobile();
  const [form] = useForm();
  const { readOnlyField } = useAppSelector((state) => state.utilsSlice);

  const router = useRouter();
  // const { branches } = useSelector((state: any) => state.companySlice);

  const [companies, setCompanies] = React.useState<CompanyResponse[] | null>(
    null
  );
  const [departments, setDepartments] = React.useState<DepartmentResponse[]>(
    []
  );
  // const [branches, setBranches] = React.useState<BranchResponse[]>([]);
  const [companyPositions, setCompanyPositions] = React.useState<
    CompanyPositionResponse[]
  >([]);
  // const { cities } = useSelector((state: any) => state.locationSlice);
  // const [search, setSearch] = useState("");

  const [request, setRequest] = useState<UpsertEmployeeRequest>({
    name: "",
    code: "",
  });

  const handleCreateEmployee: FormProps<UpsertEmployeeRequest>["onFinish"] = (
    value
  ) => {
    CompanyUseCase.CreateEmployee(value, dispatch).then(() => {
      router.push("/employee");
    });
  };

  // const getAllBranch = useCallback(() => {
  //   const request: FindDataRequest = {};

  //   CompanyUseCase.GetAllBranches(request, dispatch);
  // }, [dispatch]);

  const getAllCities = useCallback(() => {
    const request: FindDataRequest = {};

    LocationUseCase.GetAllCities(request, dispatch);
  }, [dispatch]);

  // const getAllCompanyPositions = useCallback(
  //   (params: { department_id: string }) => {
  //     UniversalUseCase.HandleOptionData(
  //       {
  //         moduleName: ModuleEnum.CompanyPositionModule,
  //         pathApi: "findCompanyPosition",
  //         p: 1,
  //         l: 50,
  //         department_id: params.department_id,
  //       },
  //       dispatch
  //     ).then((data: CompanyPositionResponse[] | Record<string, unknown>[]) =>
  //       setCompanyPositions(data as CompanyPositionResponse[])
  //     );
  //   },
  //   [dispatch]
  // );

  // const getAllDepartments = useCallback(() => {
  //   const request: FindDataRequest = {};

  //   CompanyUseCase.GetAllDepartments(request, dispatch);
  // }, [dispatch]);

  // const getCompanies = React.useMemo(() => {
  //   const response = UniversalUseCase.HandleOptionData(
  //     {
  //       moduleName: ModuleEnum.CompanyModule,
  //       pathApi: "findCompany",
  //       p: 1,
  //       l: 1000,
  //     },
  //     dispatch
  //   ).then((data: CompanyResponse[] | Record<string, unknown>[]) =>
  //     setCompanies(data as CompanyResponse[])
  //   );
  // }, [dispatch]);

  // const handleChangeCompany = (value: string) => {
  //   setRequest({
  //     ...request,
  //     company_id: value,
  //     branch_id: "",
  //     departement_id: "",
  //     company_position_id: "",
  //   });

  //   form.setFieldsValue({
  //     branch_id: undefined,
  //     departement_id: undefined,
  //     company_position_id: undefined,
  //   });

  //   setCompanyPositions([]);
  //   setDepartments([]);
  //   setBranches([]);
  // };

  // useEffect(() => {
  //   getAllCities();
  // }, [getAllCities]);

  // const Departments = React.useCallback(
  //   async (params: { company_id?: string }) => {
  //     const result = await CompanyUseCase.GetAllDepartments(
  //       { company_id: params.company_id },
  //       dispatch
  //     );
  //     setDepartments(result);
  //   },
  //   [dispatch]
  // );

  // const CompanyPositions = React.useCallback(
  //   async (params: { company_id?: string; department_id?: string }) => {
  //     try {
  //       const result = await UniversalUseCase.HandleOptionData(
  //         {
  //           company_id: params.company_id,
  //           department_id: params.department_id,
  //           moduleName: ModuleEnum.CompanyPositionModule,
  //           pathApi: "findCompanyPosition",
  //           p: 1,
  //           l: 1000,
  //         },
  //         dispatch
  //       );

  //       setCompanyPositions(result as unknown as CompanyPositionResponse[]);
  //     } catch (error) {}
  //   },
  //   [dispatch]
  // );

  // const BranchCompany = React.useCallback(
  //   (params: { company_id?: string }) => {
  //     const result = UniversalUseCase.HandleOptionData(
  //       {
  //         company_id: params.company_id,
  //         moduleName: ModuleEnum.BranchModule,
  //         pathApi: "findBranch",
  //         p: 1,
  //         l: 100,
  //       },
  //       dispatch
  //     )
  //       .then((data: BranchResponse[] | Record<string, unknown>[]) =>
  //         setBranches(data as BranchResponse[])
  //       )
  //       .catch((error) => console.log(error));
  //   },
  //   [dispatch]
  // );

  // const handleOnChangeCompany = (value: any) => {
  //   BranchCompany({ company_id: value });
  //   Departments({ company_id: value });
  //   form.setFieldsValue({
  //     branch_id: undefined,
  //     departement_id: undefined,
  //     company_position_id: undefined,
  //   });
  // };
  // const optionsCompany = React.useMemo(() => {
  //   if (!companies) return [];

  //   return companies.map((val) => ({
  //     value: val.id,
  //     label: val.nama_company,
  //   }));
  // }, [companies]);

  // const optionsDepartment = React.useMemo(() => {
  //   if (!departments) return [];

  //   return departments.map((val) => ({
  //     value: val.id,
  //     label: val.departement_name,
  //   }));
  // }, [departments]);

  // const optionsCompanyPosition = React.useMemo(() => {
  //   if (!companyPositions) return [];

  //   return companyPositions.map((val) => ({
  //     value: val.id,
  //     label: val.company_position_name,
  //   }));
  // }, [companyPositions]);

  // const { readOnlyFieldModule, handlePlaceHolderField, handleReadOnlyField } =
  //   UseReadyOnlyField({
  //     moduleName: ModuleEnum.EmployeeModule,
  //     readOnlyField,
  //   });

  return (
    <Form
      onFinish={handleCreateEmployee}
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
                name="code"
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
              width: isMobile ? "120px" : "240px",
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
              width: isMobile ? "120px" : "240px",
            }}
            htmlType="submit"
            size="large"
          >
            Add
          </Button>
        </div>
      </div>
    </Form>
  );
}
